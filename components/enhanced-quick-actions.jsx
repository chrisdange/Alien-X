"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Plus,
  Users,
  Calendar,
  Car,
  Settings,
  Download,
  Upload,
  FileText,
  Star,
  Clock,
  Keyboard,
  Heart,
  MoreHorizontal
} from "lucide-react";
import { useRouter } from "next/navigation";

const quickActions = [
  {
    id: "add-car",
    label: "Add Car",
    icon: Plus,
    href: "/admin/cars/add",
    color: "from-blue-500 to-blue-600",
    shortcut: "Ctrl+N",
    category: "management"
  },
  {
    id: "view-users",
    label: "View Users",
    icon: Users,
    href: "/admin/users",
    color: "from-purple-500 to-purple-600",
    shortcut: "Ctrl+U",
    category: "management"
  },
  {
    id: "view-bookings",
    label: "View Bookings",
    icon: Calendar,
    href: "/admin/bookings",
    color: "from-green-500 to-green-600",
    shortcut: "Ctrl+B",
    category: "management"
  },
  {
    id: "manage-cars",
    label: "Manage Cars",
    icon: Car,
    href: "/admin/cars",
    color: "from-orange-500 to-orange-600",
    shortcut: "Ctrl+M",
    category: "management"
  },
  {
    id: "export-data",
    label: "Export Data",
    icon: Download,
    action: "export",
    color: "from-teal-500 to-teal-600",
    shortcut: "Ctrl+E",
    category: "data"
  },
  {
    id: "import-data",
    label: "Import Data",
    icon: Upload,
    action: "import",
    color: "from-indigo-500 to-indigo-600",
    shortcut: "Ctrl+I",
    category: "data"
  },
  {
    id: "generate-report",
    label: "Generate Report",
    icon: FileText,
    action: "report",
    color: "from-pink-500 to-pink-600",
    shortcut: "Ctrl+R",
    category: "reports"
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    href: "/admin/settings",
    color: "from-gray-500 to-gray-600",
    shortcut: "Ctrl+,",
    category: "system"
  }
];

export default function EnhancedQuickActions() {
  const router = useRouter();
  const [recentActions, setRecentActions] = useState([]);
  const [favoriteActions, setFavoriteActions] = useState(new Set());
  const [showShortcuts, setShowShortcuts] = useState(false);

  // Load favorites from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('favoriteActions');
    if (saved) {
      setFavoriteActions(new Set(JSON.parse(saved)));
    }

    const savedRecent = localStorage.getItem('recentActions');
    if (savedRecent) {
      setRecentActions(JSON.parse(savedRecent));
    }
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey) {
        const action = quickActions.find(a => 
          a.shortcut === `${e.ctrlKey ? 'Ctrl' : 'Cmd'}+${e.key.toUpperCase()}`
        );
        
        if (action) {
          e.preventDefault();
          handleActionClick(action);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleActionClick = (action) => {
    // Add to recent actions
    const newRecent = [action.id, ...recentActions.filter(id => id !== action.id)].slice(0, 5);
    setRecentActions(newRecent);
    localStorage.setItem('recentActions', JSON.stringify(newRecent));

    // Handle action
    if (action.href) {
      router.push(action.href);
    } else if (action.action) {
      handleSpecialAction(action.action);
    }
  };

  const handleSpecialAction = (actionType) => {
    switch (actionType) {
      case 'export':
        // Simulate export
        const data = { exported: true, timestamp: new Date().toISOString() };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `admin-export-${Date.now()}.json`;
        a.click();
        break;
      case 'import':
        // Simulate import dialog
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json,.csv';
        input.click();
        break;
      case 'report':
        // Generate report
        alert('Report generation started. You will be notified when complete.');
        break;
    }
  };

  const toggleFavorite = (actionId) => {
    const newFavorites = new Set(favoriteActions);
    if (newFavorites.has(actionId)) {
      newFavorites.delete(actionId);
    } else {
      newFavorites.add(actionId);
    }
    setFavoriteActions(newFavorites);
    localStorage.setItem('favoriteActions', JSON.stringify([...newFavorites]));
  };

  const favoriteActionsData = quickActions.filter(action => favoriteActions.has(action.id));
  const recentActionsData = quickActions.filter(action => recentActions.includes(action.id))
    .sort((a, b) => recentActions.indexOf(a.id) - recentActions.indexOf(b.id));

  const ActionButton = ({ action, showShortcut = false, size = "default" }) => {
    const Icon = action.icon;
    const isFavorite = favoriteActions.has(action.id);
    
    return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <div className="relative group">
              <Button
                onClick={() => handleActionClick(action)}
                className={`relative overflow-hidden bg-gradient-to-r ${action.color} text-white shadow-xl hover:scale-105 hover:shadow-2xl transition-all border-0 ${
                  size === "sm" ? "h-8 px-3 text-sm" : "h-12 px-6 text-base font-bold"
                }`}
                size={size}
              >
                <Icon className={`${size === "sm" ? "w-4 h-4" : "w-5 h-5"} mr-2`} />
                {action.label}
                {showShortcut && (
                  <Badge className="ml-2 bg-white/20 text-white text-xs">
                    {action.shortcut}
                  </Badge>
                )}
              </Button>
              
              {/* Favorite Toggle */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(action.id);
                }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-white dark:bg-neutral-800 rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart className={`w-3 h-3 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-neutral-400'}`} />
              </button>
            </div>
          </TooltipTrigger>
          <TooltipContent>
            <p>{action.label} ({action.shortcut})</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold rentify-gradient">
          Quick Actions
        </h2>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowShortcuts(!showShortcuts)}
          >
            <Keyboard className="w-4 h-4 mr-2" />
            {showShortcuts ? 'Hide' : 'Show'} Shortcuts
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setRecentActions([])}>
                Clear Recent Actions
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFavoriteActions(new Set())}>
                Clear Favorites
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Favorite Actions */}
      {favoriteActionsData.length > 0 && (
        <div>
          <h3 className="text-lg font-medium mb-3 flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <Star className="w-5 h-5 text-yellow-500" />
            Favorites
          </h3>
          <div className="flex flex-wrap gap-3">
            {favoriteActionsData.map((action) => (
              <ActionButton key={action.id} action={action} showShortcut={showShortcuts} />
            ))}
          </div>
        </div>
      )}

      {/* Recent Actions */}
      {recentActionsData.length > 0 && (
        <div>
          <h3 className="text-lg font-medium mb-3 flex items-center gap-2 text-neutral-700 dark:text-neutral-300">
            <Clock className="w-5 h-5 text-blue-500" />
            Recent
          </h3>
          <div className="flex flex-wrap gap-2">
            {recentActionsData.map((action) => (
              <ActionButton key={action.id} action={action} size="sm" />
            ))}
          </div>
        </div>
      )}

      {/* All Actions */}
      <div>
        <h3 className="text-lg font-medium mb-3 text-neutral-700 dark:text-neutral-300">
          All Actions
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <ActionButton key={action.id} action={action} showShortcut={showShortcuts} />
          ))}
        </div>
      </div>
    </div>
  );
}
