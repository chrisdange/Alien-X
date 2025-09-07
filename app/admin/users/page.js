"use client";
import { useEffect, useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Trash2,
  User as UserIcon,
  Shield,
  Ban,
  Check,
  X,
  Download,
  Filter,
  Eye,
  Clock,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Activity,
  Search,
  ChevronDown,
  RefreshCw,
} from "lucide-react";


export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState(""); // active, banned, all
  const [dateFilter, setDateFilter] = useState(""); // last7days, last30days, all
  const [activityFilter, setActivityFilter] = useState(""); // active, inactive, all
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]); // For bulk actions
  const [modalUser, setModalUser] = useState(null); // For user details modal
  const [confirmAction, setConfirmAction] = useState(null); // { type, user }
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("createdAt"); // createdAt, name, email, lastActive
  const [sortOrder, setSortOrder] = useState("desc"); // asc, desc
  const [refreshing, setRefreshing] = useState(false);
  const pageSize = 10;

  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("/api/admin/users");
        if (!res.ok) throw new Error("Failed to fetch users");
        const data = await res.json();
        setUsers(data.users || []);
      } catch (e) {
        setUsers([]);
      } finally {
        setLoading(false);
      }
    }
    fetchUsers();
  }, []);

  // Enhanced filtering logic
  useEffect(() => {
    let filtered = users.filter((user) => {
      const matchesSearch =
        user.name?.toLowerCase().includes(search.toLowerCase()) ||
        user.email?.toLowerCase().includes(search.toLowerCase()) ||
        user.role?.toLowerCase().includes(search.toLowerCase());

      const matchesRole = roleFilter ? user.role === roleFilter : true;

      const matchesStatus =
        statusFilter === "banned"
          ? user.banned
          : statusFilter === "active"
            ? !user.banned
            : true;

      const matchesDate = dateFilter
        ? (() => {
            const userDate = new Date(user.createdAt);
            const now = new Date();
            const daysAgo = (now - userDate) / (1000 * 60 * 60 * 24);

            if (dateFilter === "last7days") return daysAgo <= 7;
            if (dateFilter === "last30days") return daysAgo <= 30;
            return true;
          })()
        : true;

      const matchesActivity = activityFilter
        ? (() => {
            if (!user.lastActive) return activityFilter === "inactive";
            const lastActive = new Date(user.lastActive);
            const now = new Date();
            const daysAgo = (now - lastActive) / (1000 * 60 * 60 * 24);

            if (activityFilter === "active") return daysAgo <= 7;
            if (activityFilter === "inactive") return daysAgo > 7;
            return true;
          })()
        : true;

      return (
        matchesSearch &&
        matchesRole &&
        matchesStatus &&
        matchesDate &&
        matchesActivity
      );
    });

    // Apply sorting
    filtered.sort((a, b) => {
      let aVal, bVal;

      switch (sortBy) {
        case "name":
          aVal = a.name?.toLowerCase() || "";
          bVal = b.name?.toLowerCase() || "";
          break;
        case "email":
          aVal = a.email?.toLowerCase() || "";
          bVal = b.email?.toLowerCase() || "";
          break;
        case "lastActive":
          aVal = a.lastActive ? new Date(a.lastActive) : new Date(0);
          bVal = b.lastActive ? new Date(b.lastActive) : new Date(0);
          break;
        default: // createdAt
          aVal = new Date(a.createdAt || 0);
          bVal = new Date(b.createdAt || 0);
      }

      if (sortOrder === "asc") {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredUsers(filtered);
    setPage(1);
  }, [
    search,
    users,
    roleFilter,
    statusFilter,
    dateFilter,
    activityFilter,
    sortBy,
    sortOrder,
  ]);

  const paginatedUsers = filteredUsers.slice(
    (page - 1) * pageSize,
    page * pageSize
  );
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));

  // Calculate statistics
  const stats = {
    total: users.length,
    active: users.filter((u) => !u.banned).length,
    banned: users.filter((u) => u.banned).length,
    admins: users.filter((u) => u.role === "ADMIN").length,
    recentUsers: users.filter((u) => {
      const userDate = new Date(u.createdAt);
      const now = new Date();
      const daysAgo = (now - userDate) / (1000 * 60 * 60 * 24);
      return daysAgo <= 7;
    }).length,
    activeLastWeek: users.filter((u) => {
      if (!u.lastActive) return false;
      const lastActive = new Date(u.lastActive);
      const now = new Date();
      const daysAgo = (now - lastActive) / (1000 * 60 * 60 * 24);
      return daysAgo <= 7;
    }).length,
  };

  // Utility functions
  const refreshData = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data.users || []);
    } catch (e) {
      console.error("Failed to refresh data:", e);
    } finally {
      setRefreshing(false);
    }
  };

  const exportToCSV = () => {
    const headers = [
      "Name",
      "Email",
      "Role",
      "Status",
      "Created",
      "Last Active",
    ];
    const csvData = filteredUsers.map((user) => [
      user.name || "",
      user.email || "",
      user.role || "",
      user.banned ? "Banned" : "Active",
      user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "",
      user.lastActive
        ? new Date(user.lastActive).toLocaleDateString()
        : "Never",
    ]);

    const csvContent = [headers, ...csvData]
      .map((row) => row.map((field) => `"${field}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `users-export-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getActivityStatus = (user) => {
    if (!user.lastActive)
      return {
        status: "never",
        color: "text-neutral-400",
        text: "Never active",
      };

    const lastActive = new Date(user.lastActive);
    const now = new Date();
    const daysAgo = (now - lastActive) / (1000 * 60 * 60 * 24);

    if (daysAgo <= 1)
      return {
        status: "online",
        color: "text-green-500",
        text: "Active today",
      };
    if (daysAgo <= 7)
      return {
        status: "recent",
        color: "text-blue-500",
        text: "Active this week",
      };
    if (daysAgo <= 30)
      return {
        status: "inactive",
        color: "text-yellow-500",
        text: "Active this month",
      };
    return { status: "dormant", color: "text-red-500", text: "Inactive" };
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, role: newRole }),
      });
      if (!res.ok) throw new Error("Failed to update user role");
      setUsers((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );
    } catch (e) {
      alert("Could not update user role: " + (e.message || e));
    }
  };

  const handleDelete = async (userId) => {
    // TODO: Implement API call to delete user
    setConfirmAction({
      type: "delete",
      user: users.find((u) => u.id === userId),
    });
  };

  const handlePromote = (userId) => {
    setConfirmAction({
      type: "promote",
      user: users.find((u) => u.id === userId),
    });
  };
  const handleDemote = (userId) => {
    setConfirmAction({
      type: "demote",
      user: users.find((u) => u.id === userId),
    });
  };
  const handleBan = (userId) => {
    setConfirmAction({ type: "ban", user: users.find((u) => u.id === userId) });
  };
  const handleUnban = (userId) => {
    setConfirmAction({
      type: "unban",
      user: users.find((u) => u.id === userId),
    });
  };

  const handleBulkDelete = () => {
    setConfirmAction({
      type: "bulkDelete",
      users: users.filter((u) => selected.includes(u.id)),
    });
  };

  const handleBulkPromote = () => {
    setConfirmAction({
      type: "bulkPromote",
      users: users.filter((u) => selected.includes(u.id) && u.role === "USER"),
    });
  };

  const handleBulkDemote = () => {
    setConfirmAction({
      type: "bulkDemote",
      users: users.filter((u) => selected.includes(u.id) && u.role === "ADMIN"),
    });
  };

  const handleBulkBan = () => {
    setConfirmAction({
      type: "bulkBan",
      users: users.filter((u) => selected.includes(u.id) && !u.banned),
    });
  };

  const handleBulkUnban = () => {
    setConfirmAction({
      type: "bulkUnban",
      users: users.filter((u) => selected.includes(u.id) && u.banned),
    });
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-neutral-50 via-neutral-100/50 to-white dark:from-neutral-900 dark:via-neutral-950 dark:to-neutral-900 py-6 md:py-8">
      {/* Decorative blurred car image background */}
      <img
        src="/cars/1751333461530_2.webp"
        alt="Car background"
        className="pointer-events-none select-none absolute opacity-5 blur-3xl scale-150 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block"
        style={{ zIndex: 0 }}
      />

      <div className="w-full max-w-7xl z-10 mx-auto px-4 md:px-8 space-y-6">
        {/* Statistics Dashboard */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800">
                  <Users
                    size={20}
                    className="text-neutral-600 dark:text-neutral-400"
                  />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {stats.total}
                  </p>
                  <p className="text-sm text-neutral-500">Total Users</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30">
                  <UserCheck
                    size={20}
                    className="text-green-600 dark:text-green-400"
                  />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {stats.active}
                  </p>
                  <p className="text-sm text-neutral-500">Active Users</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-100 dark:bg-red-900/30">
                  <UserX size={20} className="text-red-600 dark:text-red-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {stats.banned}
                  </p>
                  <p className="text-sm text-neutral-500">Banned Users</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <ShieldCheck
                    size={20}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {stats.admins}
                  </p>
                  <p className="text-sm text-neutral-500">Admins</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <Clock
                    size={20}
                    className="text-purple-600 dark:text-purple-400"
                  />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {stats.recentUsers}
                  </p>
                  <p className="text-sm text-neutral-500">New (7 days)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                  <Activity
                    size={20}
                    className="text-orange-600 dark:text-orange-400"
                  />
                </div>
                <div>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                    {stats.activeLastWeek}
                  </p>
                  <p className="text-sm text-neutral-500">Active (7 days)</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters Section */}
        <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search
                  size={20}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  type="text"
                  placeholder="Search users by name, email, or role..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 flex-wrap">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className="rounded-xl"
                >
                  <Filter size={16} className="mr-2" />
                  Filters
                  <ChevronDown
                    size={16}
                    className={`ml-2 transition-transform ${showFilters ? "rotate-180" : ""}`}
                  />
                </Button>

                <Button
                  variant="outline"
                  onClick={refreshData}
                  disabled={refreshing}
                  className="rounded-xl"
                >
                  <RefreshCw
                    size={16}
                    className={`mr-2 ${refreshing ? "animate-spin" : ""}`}
                  />
                  Refresh
                </Button>

                <Button
                  variant="outline"
                  onClick={exportToCSV}
                  className="rounded-xl"
                >
                  <Download size={16} className="mr-2" />
                  Export CSV
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            {showFilters && (
              <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Role
                    </label>
                    <select
                      value={roleFilter}
                      onChange={(e) => setRoleFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500"
                    >
                      <option value="">All Roles</option>
                      <option value="ADMIN">Admin</option>
                      <option value="USER">User</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Status
                    </label>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500"
                    >
                      <option value="">All Status</option>
                      <option value="active">Active</option>
                      <option value="banned">Banned</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Registration
                    </label>
                    <select
                      value={dateFilter}
                      onChange={(e) => setDateFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500"
                    >
                      <option value="">All Time</option>
                      <option value="last7days">Last 7 days</option>
                      <option value="last30days">Last 30 days</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Activity
                    </label>
                    <select
                      value={activityFilter}
                      onChange={(e) => setActivityFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500"
                    >
                      <option value="">All Activity</option>
                      <option value="active">Active (7 days)</option>
                      <option value="inactive">Inactive (7+ days)</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Sort By
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500"
                    >
                      <option value="createdAt">Registration Date</option>
                      <option value="name">Name</option>
                      <option value="email">Email</option>
                      <option value="lastActive">Last Active</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                      Order
                    </label>
                    <select
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-neutral-500"
                    >
                      <option value="desc">Newest First</option>
                      <option value="asc">Oldest First</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
        {/* Enhanced Bulk Actions Bar */}
        {selected.length > 0 && (
          <Card className="bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {selected.length} user{selected.length > 1 ? "s" : ""}{" "}
                    selected
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelected([])}
                    className="h-6 w-6 p-0 rounded-full"
                  >
                    <X size={14} />
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {users.filter(
                    (u) => selected.includes(u.id) && u.role === "USER"
                  ).length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBulkPromote}
                      className="rounded-full"
                    >
                      <Shield size={14} className="mr-1" />
                      Promote to Admin (
                      {
                        users.filter(
                          (u) => selected.includes(u.id) && u.role === "USER"
                        ).length
                      }
                      )
                    </Button>
                  )}

                  {users.filter(
                    (u) => selected.includes(u.id) && u.role === "ADMIN"
                  ).length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBulkDemote}
                      className="rounded-full"
                    >
                      <Shield size={14} className="mr-1" />
                      Demote to User (
                      {
                        users.filter(
                          (u) => selected.includes(u.id) && u.role === "ADMIN"
                        ).length
                      }
                      )
                    </Button>
                  )}

                  {users.filter((u) => selected.includes(u.id) && !u.banned)
                    .length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBulkBan}
                      className="rounded-full"
                    >
                      <Ban size={14} className="mr-1" />
                      Ban (
                      {
                        users.filter(
                          (u) => selected.includes(u.id) && !u.banned
                        ).length
                      }
                      )
                    </Button>
                  )}

                  {users.filter((u) => selected.includes(u.id) && u.banned)
                    .length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBulkUnban}
                      className="rounded-full"
                    >
                      <Check size={14} className="mr-1" />
                      Unban (
                      {
                        users.filter((u) => selected.includes(u.id) && u.banned)
                          .length
                      }
                      )
                    </Button>
                  )}

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={handleBulkDelete}
                    className="rounded-full"
                  >
                    <Trash2 size={14} className="mr-1" />
                    Delete Selected
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        {/* Enhanced Users Table */}
        <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg rounded-2xl overflow-hidden">
          <CardContent className="p-0">
            {/* Mobile Card View */}
            <div className="block md:hidden">
              {loading ? (
                [...Array(pageSize)].map((_, i) => (
                  <div key={i} className="p-4 border-b border-neutral-200 dark:border-neutral-700">
                    <div className="flex items-center gap-3 mb-3">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-48" />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-8 w-20 rounded-full" />
                      <Skeleton className="h-8 w-16 rounded-full" />
                    </div>
                  </div>
                ))
              ) : paginatedUsers.length > 0 ? (
                paginatedUsers.map((user) => {
                  const activityStatus = getActivityStatus(user);
                  return (
                    <div key={user.id} className="p-4 border-b border-neutral-200 dark:border-neutral-700 last:border-b-0">
                      <div className="flex items-start gap-3 mb-3">
                        <input
                          type="checkbox"
                          checked={selected.includes(user.id)}
                          onChange={(e) =>
                            setSelected(
                              e.target.checked
                                ? [...selected, user.id]
                                : selected.filter((id) => id !== user.id)
                            )
                          }
                          className="mt-1 rounded border-neutral-300 dark:border-neutral-600"
                        />
                        <div className="relative">
                          {user.avatarUrl ? (
                            <img
                              src={user.avatarUrl}
                              alt={user.name}
                              className="w-12 h-12 rounded-full object-cover border-2 border-neutral-200 dark:border-neutral-700"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-600 flex items-center justify-center text-neutral-600 dark:text-neutral-300 font-bold border-2 border-neutral-200 dark:border-neutral-700">
                              {user.name ? user.name[0].toUpperCase() : <UserIcon size={24} />}
                            </div>
                          )}
                          <div
                            className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900 ${
                              activityStatus.status === "online"
                                ? "bg-green-500"
                                : activityStatus.status === "recent"
                                ? "bg-blue-500"
                                : activityStatus.status === "inactive"
                                ? "bg-yellow-500"
                                : "bg-neutral-400"
                            }`}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                              {user.name || "Unnamed User"}
                            </h3>
                            {user.banned && (
                              <span className="px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-semibold">
                                Banned
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-neutral-600 dark:text-neutral-400 truncate mb-1">
                            {user.email}
                          </p>
                          <div className="flex items-center gap-2 mb-2">
                            <span
                              className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                                user.role === "ADMIN"
                                  ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                                  : "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                              }`}
                            >
                              {user.role}
                            </span>
                            <span className={`text-xs flex items-center gap-1 ${activityStatus.color}`}>
                              <div className={`w-2 h-2 rounded-full ${
                                activityStatus.status === "online"
                                  ? "bg-green-500"
                                  : activityStatus.status === "recent"
                                  ? "bg-blue-500"
                                  : activityStatus.status === "inactive"
                                  ? "bg-yellow-500"
                                  : "bg-neutral-400"
                              }`} />
                              {activityStatus.text}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => setModalUser(user)}
                              className="rounded-full p-2 h-8 w-8"
                            >
                              <Eye size={14} />
                            </Button>
                            {user.role === "USER" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-full text-xs px-2 py-1 h-7"
                                onClick={() => handlePromote(user.id)}
                              >
                                <Shield size={12} className="mr-1" />
                                Promote
                              </Button>
                            )}
                            {user.role === "ADMIN" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-full text-xs px-2 py-1 h-7"
                                onClick={() => handleDemote(user.id)}
                              >
                                <Shield size={12} className="mr-1" />
                                Demote
                              </Button>
                            )}
                            {!user.banned ? (
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-full text-xs px-2 py-1 h-7 text-orange-600 border-orange-200 hover:bg-orange-50 dark:text-orange-400 dark:border-orange-800"
                                onClick={() => handleBan(user.id)}
                              >
                                <Ban size={12} className="mr-1" />
                                Ban
                              </Button>
                            ) : (
                              <Button
                                variant="outline"
                                size="sm"
                                className="rounded-full text-xs px-2 py-1 h-7 text-green-600 border-green-200 hover:bg-green-50 dark:text-green-400 dark:border-green-800"
                                onClick={() => handleUnban(user.id)}
                              >
                                <Check size={12} className="mr-1" />
                                Unban
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="rounded-full p-2 h-8 w-8 text-red-600 hover:bg-red-50 dark:text-red-400"
                              onClick={() => handleDelete(user.id)}
                            >
                              <Trash2 size={12} />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-12 text-center">
                  <Users size={48} className="mx-auto text-neutral-400 dark:text-neutral-600 mb-3" />
                  <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-1">
                    No users found
                  </p>
                  <p className="text-neutral-500 dark:text-neutral-400">
                    {search || roleFilter || statusFilter || dateFilter || activityFilter
                      ? "Try adjusting your filters"
                      : "No users registered yet"}
                  </p>
                </div>
              )}
            </div>

            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gradient-to-r from-neutral-100/80 to-neutral-50/80 dark:from-neutral-800/80 dark:to-neutral-700/80 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-4 text-left">
                      <input
                        type="checkbox"
                        checked={
                          selected.length === paginatedUsers.length &&
                          paginatedUsers.length > 0
                        }
                        onChange={(e) =>
                          setSelected(
                            e.target.checked
                              ? paginatedUsers.map((u) => u.id)
                              : []
                          )
                        }
                        className="rounded border-neutral-300 dark:border-neutral-600"
                      />
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-700">
                      User
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-700">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-700">
                      Role & Status
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-700">
                      Activity
                    </th>
                    <th className="px-6 py-4 text-left font-semibold text-neutral-900 dark:text-neutral-100 border-b border-neutral-200 dark:border-neutral-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    [...Array(pageSize)].map((_, i) => (
                      <tr
                        key={i}
                        className={
                          i % 2 === 0
                            ? "bg-white/70 dark:bg-neutral-900/70"
                            : "bg-neutral-50/50 dark:bg-neutral-800/50"
                        }
                      >
                        <td className="px-4 py-4">
                          <Skeleton className="h-4 w-4 rounded" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <Skeleton className="h-10 w-10 rounded-full" />
                            <div className="space-y-1">
                              <Skeleton className="h-4 w-24" />
                              <Skeleton className="h-3 w-16" />
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Skeleton className="h-4 w-32" />
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <Skeleton className="h-4 w-16" />
                            <Skeleton className="h-3 w-12" />
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-3 w-16" />
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <Skeleton className="h-8 w-16 rounded-full" />
                            <Skeleton className="h-8 w-16 rounded-full" />
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : paginatedUsers.length > 0 ? (
                    paginatedUsers.map((user, i) => {
                      const activityStatus = getActivityStatus(user);
                      return (
                        <tr
                          key={user.id}
                          className={`transition-all duration-200 ${
                            i % 2 === 0
                              ? "bg-white/70 dark:bg-neutral-900/70"
                              : "bg-neutral-50/50 dark:bg-neutral-800/50"
                          } hover:bg-neutral-100/80 dark:hover:bg-neutral-700/50 ${
                            user.banned ? "opacity-75" : ""
                          }`}
                        >
                          <td className="px-4 py-4">
                            <input
                              type="checkbox"
                              checked={selected.includes(user.id)}
                              onChange={(e) =>
                                setSelected(
                                  e.target.checked
                                    ? [...selected, user.id]
                                    : selected.filter((id) => id !== user.id)
                                )
                              }
                              className="rounded border-neutral-300 dark:border-neutral-600"
                            />
                          </td>

                          <td className="px-6 py-4">
                            <div
                              className="flex items-center gap-3 cursor-pointer group"
                              onClick={() => setModalUser(user)}
                            >
                              <div className="relative">
                                {user.avatarUrl ? (
                                  <img
                                    src={user.avatarUrl}
                                    alt={user.name}
                                    className="w-10 h-10 rounded-full object-cover border-2 border-neutral-200 dark:border-neutral-700"
                                  />
                                ) : (
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-600 flex items-center justify-center text-neutral-600 dark:text-neutral-300 font-bold border-2 border-neutral-200 dark:border-neutral-700">
                                    {user.name ? (
                                      user.name[0].toUpperCase()
                                    ) : (
                                      <UserIcon size={20} />
                                    )}
                                  </div>
                                )}
                                {/* Activity indicator dot */}
                                <div
                                  className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white dark:border-neutral-900 ${
                                    activityStatus.status === "online"
                                      ? "bg-green-500"
                                      : activityStatus.status === "recent"
                                      ? "bg-blue-500"
                                      : activityStatus.status === "inactive"
                                      ? "bg-yellow-500"
                                      : "bg-neutral-400"
                                  }`}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition-colors">
                                    {user.name || "Unnamed User"}
                                  </span>
                                  {user.banned && (
                                    <span className="px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-semibold">
                                      Banned
                                    </span>
                                  )}
                                </div>
                                <div className="text-sm text-neutral-500 dark:text-neutral-400 truncate">
                                  {user.email}
                                </div>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <div className="text-neutral-900 dark:text-neutral-100">
                              {user.email}
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <div className="space-y-2">
                              <span
                                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                                  user.role === "ADMIN"
                                    ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                                    : "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                                }`}
                              >
                                {user.role}
                              </span>
                              {user.banned ? (
                                <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
                                  <Ban size={12} />
                                  <span className="text-xs">Banned</span>
                                </div>
                              ) : (
                                <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                                  <Check size={12} />
                                  <span className="text-xs">Active</span>
                                </div>
                              )}
                            </div>
                          </td>

                          <td className="px-6 py-4">
                            <div className="space-y-1">
                              <div className="text-sm text-neutral-900 dark:text-neutral-100">
                                {user.createdAt
                                  ? new Date(user.createdAt).toLocaleDateString()
                                  : "-"}
                              </div>
                              <div className={`text-xs flex items-center gap-1 ${activityStatus.color}`}>
                                <div className={`w-2 h-2 rounded-full ${
                                  activityStatus.status === "online"
                                    ? "bg-green-500"
                                    : activityStatus.status === "recent"
                                    ? "bg-blue-500"
                                    : activityStatus.status === "inactive"
                                    ? "bg-yellow-500"
                                    : "bg-neutral-400"
                                }`} />
                                {activityStatus.text}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setModalUser(user)}
                                className="rounded-full p-2 h-8 w-8"
                                title="View Details"
                              >
                                <Eye size={14} />
                              </Button>

                              {user.role === "USER" && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-full"
                                  onClick={() => handlePromote(user.id)}
                                  title="Promote to Admin"
                                >
                                  <Shield size={14} className="mr-1" />
                                  Promote
                                </Button>
                              )}

                              {user.role === "ADMIN" && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-full"
                                  onClick={() => handleDemote(user.id)}
                                  title="Demote to User"
                                >
                                  <Shield size={14} className="mr-1" />
                                  Demote
                                </Button>
                              )}

                              {!user.banned ? (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-full text-orange-600 border-orange-200 hover:bg-orange-50 dark:text-orange-400 dark:border-orange-800 dark:hover:bg-orange-900/20"
                                  onClick={() => handleBan(user.id)}
                                  title="Ban User"
                                >
                                  <Ban size={14} className="mr-1" />
                                  Ban
                                </Button>
                              ) : (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-full text-green-600 border-green-200 hover:bg-green-50 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900/20"
                                  onClick={() => handleUnban(user.id)}
                                  title="Unban User"
                                >
                                  <Check size={14} className="mr-1" />
                                  Unban
                                </Button>
                              )}

                              <Button
                                variant="ghost"
                                size="sm"
                                className="rounded-full p-2 h-8 w-8 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                                onClick={() => handleDelete(user.id)}
                                title="Delete User"
                              >
                                <Trash2 size={14} />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <Users size={48} className="text-neutral-400 dark:text-neutral-600" />
                          <div>
                            <p className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                              No users found
                            </p>
                            <p className="text-neutral-500 dark:text-neutral-400">
                              {search || roleFilter || statusFilter || dateFilter || activityFilter
                                ? "Try adjusting your filters to see more results"
                                : "No users have been registered yet"}
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
        {/* Enhanced User Details Modal */}
        {modalUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="sticky top-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-700 p-6 rounded-t-2xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      {modalUser.avatarUrl ? (
                        <img
                          src={modalUser.avatarUrl}
                          alt={modalUser.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-neutral-200 dark:border-neutral-700"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-600 flex items-center justify-center text-2xl text-neutral-600 dark:text-neutral-300 font-bold border-2 border-neutral-200 dark:border-neutral-700">
                          {modalUser.name ? (
                            modalUser.name[0].toUpperCase()
                          ) : (
                            <UserIcon size={32} />
                          )}
                        </div>
                      )}
                      <div
                        className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-neutral-900 ${
                          getActivityStatus(modalUser).status === "online"
                            ? "bg-green-500"
                            : getActivityStatus(modalUser).status === "recent"
                            ? "bg-blue-500"
                            : getActivityStatus(modalUser).status === "inactive"
                            ? "bg-yellow-500"
                            : "bg-neutral-400"
                        }`}
                      />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                        {modalUser.name || "Unnamed User"}
                      </h2>
                      <p className="text-neutral-600 dark:text-neutral-400">{modalUser.email}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            modalUser.role === "ADMIN"
                              ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                              : "bg-neutral-200 dark:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                          }`}
                        >
                          {modalUser.role}
                        </span>
                        {modalUser.banned && (
                          <span className="px-2 py-1 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-xs font-semibold">
                            Banned
                          </span>
                        )}
                        <span className={`text-xs ${getActivityStatus(modalUser).color}`}>
                          {getActivityStatus(modalUser).text}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setModalUser(null)}
                    className="rounded-full p-2 h-8 w-8"
                  >
                    <X size={16} />
                  </Button>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* User Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                      {modalUser.createdAt
                        ? Math.floor((new Date() - new Date(modalUser.createdAt)) / (1000 * 60 * 60 * 24))
                        : "-"}
                    </div>
                    <div className="text-sm text-neutral-500">Days since joined</div>
                  </div>
                  <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                      {modalUser.lastActive
                        ? Math.floor((new Date() - new Date(modalUser.lastActive)) / (1000 * 60 * 60 * 24))
                        : "-"}
                    </div>
                    <div className="text-sm text-neutral-500">Days since active</div>
                  </div>
                  <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">0</div>
                    <div className="text-sm text-neutral-500">Total bookings</div>
                  </div>
                  <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-4">
                    <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">0</div>
                    <div className="text-sm text-neutral-500">Active bookings</div>
                  </div>
                </div>

                {/* User Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Account Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Registration Date
                      </label>
                      <div className="text-neutral-900 dark:text-neutral-100">
                        {modalUser.createdAt
                          ? new Date(modalUser.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "Unknown"}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                        Last Activity
                      </label>
                      <div className="text-neutral-900 dark:text-neutral-100">
                        {modalUser.lastActive
                          ? new Date(modalUser.lastActive).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "Never"}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity Timeline Placeholder */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">Recent Activity</h3>
                  <div className="bg-neutral-50 dark:bg-neutral-800 rounded-lg p-6 text-center">
                    <Activity size={32} className="mx-auto text-neutral-400 dark:text-neutral-600 mb-2" />
                    <p className="text-neutral-500 dark:text-neutral-400">
                      Activity timeline will be available when booking history is implemented
                    </p>
                  </div>
                </div>
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-700">
                  {modalUser.role === "USER" && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        handlePromote(modalUser.id);
                        setModalUser(null);
                      }}
                      className="rounded-full"
                    >
                      <Shield size={16} className="mr-2" />
                      Promote to Admin
                    </Button>
                  )}

                  {modalUser.role === "ADMIN" && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleDemote(modalUser.id);
                        setModalUser(null);
                      }}
                      className="rounded-full"
                    >
                      <Shield size={16} className="mr-2" />
                      Demote to User
                    </Button>
                  )}

                  {!modalUser.banned ? (
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleBan(modalUser.id);
                        setModalUser(null);
                      }}
                      className="rounded-full text-orange-600 border-orange-200 hover:bg-orange-50 dark:text-orange-400 dark:border-orange-800 dark:hover:bg-orange-900/20"
                    >
                      <Ban size={16} className="mr-2" />
                      Ban User
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() => {
                        handleUnban(modalUser.id);
                        setModalUser(null);
                      }}
                      className="rounded-full text-green-600 border-green-200 hover:bg-green-50 dark:text-green-400 dark:border-green-800 dark:hover:bg-green-900/20"
                    >
                      <Check size={16} className="mr-2" />
                      Unban User
                    </Button>
                  )}

                  <Button
                    variant="destructive"
                    onClick={() => {
                      handleDelete(modalUser.id);
                      setModalUser(null);
                    }}
                    className="rounded-full"
                  >
                    <Trash2 size={16} className="mr-2" />
                    Delete User
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Enhanced Confirm Action Dialog */}
        {confirmAction && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-md w-full">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-full ${
                      confirmAction.type.includes("delete") || confirmAction.type === "ban"
                        ? "bg-red-100 dark:bg-red-900/30"
                        : confirmAction.type === "unban" || confirmAction.type.includes("promote")
                        ? "bg-green-100 dark:bg-green-900/30"
                        : "bg-blue-100 dark:bg-blue-900/30"
                    }`}>
                      {confirmAction.type.includes("delete") ? (
                        <Trash2 size={20} className="text-red-600 dark:text-red-400" />
                      ) : confirmAction.type === "ban" ? (
                        <Ban size={20} className="text-red-600 dark:text-red-400" />
                      ) : confirmAction.type === "unban" ? (
                        <Check size={20} className="text-green-600 dark:text-green-400" />
                      ) : (
                        <Shield size={20} className="text-blue-600 dark:text-blue-400" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                      Confirm Action
                    </h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirmAction(null)}
                    className="rounded-full p-2 h-8 w-8"
                  >
                    <X size={16} />
                  </Button>
                </div>

                <div className="mb-6">
                  <p className="text-neutral-700 dark:text-neutral-300">
                    {confirmAction.type === "delete" &&
                      `Are you sure you want to delete ${confirmAction.user?.name || confirmAction.user?.email}? This action cannot be undone.`}
                    {confirmAction.type === "promote" &&
                      `Promote ${confirmAction.user?.name || confirmAction.user?.email} to Admin? They will have full administrative privileges.`}
                    {confirmAction.type === "demote" &&
                      `Demote ${confirmAction.user?.name || confirmAction.user?.email} to User? They will lose administrative privileges.`}
                    {confirmAction.type === "ban" &&
                      `Ban ${confirmAction.user?.name || confirmAction.user?.email}? They will not be able to access the platform.`}
                    {confirmAction.type === "unban" &&
                      `Unban ${confirmAction.user?.name || confirmAction.user?.email}? They will regain access to the platform.`}
                    {confirmAction.type === "bulkDelete" &&
                      `Are you sure you want to delete ${confirmAction.users?.length} selected users? This action cannot be undone.`}
                    {confirmAction.type === "bulkPromote" &&
                      `Promote ${confirmAction.users?.length} selected users to Admin? They will have full administrative privileges.`}
                    {confirmAction.type === "bulkDemote" &&
                      `Demote ${confirmAction.users?.length} selected admins to User? They will lose administrative privileges.`}
                    {confirmAction.type === "bulkBan" &&
                      `Ban ${confirmAction.users?.length} selected users? They will not be able to access the platform.`}
                    {confirmAction.type === "bulkUnban" &&
                      `Unban ${confirmAction.users?.length} selected users? They will regain access to the platform.`}
                  </p>
                </div>

                <div className="flex gap-3 justify-end">
                  <Button
                    variant="outline"
                    onClick={() => setConfirmAction(null)}
                    className="rounded-full"
                  >
                    Cancel
                  </Button>
                  <Button
                    variant={
                      confirmAction.type.includes("delete") || confirmAction.type.includes("ban")
                        ? "destructive"
                        : "default"
                    }
                    onClick={async () => {
                      if (confirmAction.type === "delete") {
                        // Delete single user
                        try {
                          await fetch("/api/admin/users", {
                            method: "DELETE",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: confirmAction.user.id }),
                          });
                          setUsers((prev) =>
                            prev.filter((u) => u.id !== confirmAction.user.id)
                          );
                        } catch (e) {
                          alert("Failed to delete user.");
                        }
                      } else if (confirmAction.type === "promote") {
                        // Promote user to admin
                        try {
                          await fetch("/api/admin/users", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              id: confirmAction.user.id,
                              role: "ADMIN",
                            }),
                          });
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === confirmAction.user.id
                                ? { ...u, role: "ADMIN" }
                                : u
                            )
                          );
                        } catch (e) {
                          alert("Failed to promote user.");
                        }
                      } else if (confirmAction.type === "demote") {
                        // Demote admin to user
                        try {
                          await fetch("/api/admin/users", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              id: confirmAction.user.id,
                              role: "USER",
                            }),
                          });
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === confirmAction.user.id
                                ? { ...u, role: "USER" }
                                : u
                            )
                          );
                        } catch (e) {
                          alert("Failed to demote user.");
                        }
                      } else if (confirmAction.type === "ban") {
                        // Ban user
                        try {
                          await fetch("/api/admin/users", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              id: confirmAction.user.id,
                              banned: true,
                            }),
                          });
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === confirmAction.user.id
                                ? { ...u, banned: true }
                                : u
                            )
                          );
                        } catch (e) {
                          alert("Failed to ban user.");
                        }
                      } else if (confirmAction.type === "unban") {
                        // Unban user
                        try {
                          await fetch("/api/admin/users", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              id: confirmAction.user.id,
                              banned: false,
                            }),
                          });
                          setUsers((prev) =>
                            prev.map((u) =>
                              u.id === confirmAction.user.id
                                ? { ...u, banned: false }
                                : u
                            )
                          );
                        } catch (e) {
                          alert("Failed to unban user.");
                        }
                      } else if (confirmAction.type === "bulkDelete") {
                        // Bulk delete users
                        try {
                          await Promise.all(
                            confirmAction.users.map(async (user) => {
                              await fetch("/api/admin/users", {
                                method: "DELETE",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: user.id }),
                              });
                            })
                          );
                          setUsers((prev) =>
                            prev.filter(
                              (u) =>
                                !confirmAction.users.some(
                                  (del) => del.id === u.id
                                )
                            )
                          );
                          setSelected([]);
                        } catch (e) {
                          alert("Failed to delete selected users.");
                        }
                      } else if (confirmAction.type === "bulkPromote") {
                        // Bulk promote users to admin
                        try {
                          await Promise.all(
                            confirmAction.users.map(async (user) => {
                              await fetch("/api/admin/users", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: user.id, role: "ADMIN" }),
                              });
                            })
                          );
                          setUsers((prev) =>
                            prev.map((u) =>
                              confirmAction.users.some((promoted) => promoted.id === u.id)
                                ? { ...u, role: "ADMIN" }
                                : u
                            )
                          );
                          setSelected([]);
                        } catch (e) {
                          alert("Failed to promote selected users.");
                        }
                      } else if (confirmAction.type === "bulkDemote") {
                        // Bulk demote admins to user
                        try {
                          await Promise.all(
                            confirmAction.users.map(async (user) => {
                              await fetch("/api/admin/users", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: user.id, role: "USER" }),
                              });
                            })
                          );
                          setUsers((prev) =>
                            prev.map((u) =>
                              confirmAction.users.some((demoted) => demoted.id === u.id)
                                ? { ...u, role: "USER" }
                                : u
                            )
                          );
                          setSelected([]);
                        } catch (e) {
                          alert("Failed to demote selected users.");
                        }
                      } else if (confirmAction.type === "bulkBan") {
                        // Bulk ban users
                        try {
                          await Promise.all(
                            confirmAction.users.map(async (user) => {
                              await fetch("/api/admin/users", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: user.id, banned: true }),
                              });
                            })
                          );
                          setUsers((prev) =>
                            prev.map((u) =>
                              confirmAction.users.some((banned) => banned.id === u.id)
                                ? { ...u, banned: true }
                                : u
                            )
                          );
                          setSelected([]);
                        } catch (e) {
                          alert("Failed to ban selected users.");
                        }
                      } else if (confirmAction.type === "bulkUnban") {
                        // Bulk unban users
                        try {
                          await Promise.all(
                            confirmAction.users.map(async (user) => {
                              await fetch("/api/admin/users", {
                                method: "PATCH",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({ id: user.id, banned: false }),
                              });
                            })
                          );
                          setUsers((prev) =>
                            prev.map((u) =>
                              confirmAction.users.some((unbanned) => unbanned.id === u.id)
                                ? { ...u, banned: false }
                                : u
                            )
                          );
                          setSelected([]);
                        } catch (e) {
                          alert("Failed to unban selected users.");
                        }
                      }
                    setConfirmAction(null);
                  }}
                >
                  Confirm
                </Button>
              </div>
            </div>
          </div>
        )
        {/* Enhanced Pagination */}
        {totalPages > 1 && (
          <Card className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm border-0 shadow-lg">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, filteredUsers.length)} of {filteredUsers.length} users
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page === 1}
                    className="rounded-full"
                  >
                    Previous
                  </Button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (page <= 3) {
                        pageNum = i + 1;
                      } else if (page >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = page - 2 + i;
                      }

                      return (
                        <Button
                          key={pageNum}
                          variant={page === pageNum ? "default" : "ghost"}
                          size="sm"
                          onClick={() => setPage(pageNum)}
                          className="rounded-full w-8 h-8 p-0"
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page === totalPages}
                    className="rounded-full"
                  >
                    Next
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <style jsx global>{`
          .admin-users-page {
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, #e2e8f0 100%);
          }
          .dark .admin-users-page {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
          }
          .glass-card {
            backdrop-filter: blur(12px);
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.2);
          }
          .dark .glass-card {
            background: rgba(15, 23, 42, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
          .activity-dot {
            animation: pulse 2s infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </div>
  )}
    </div>
  </div>
)}
