"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Settings,
  Moon,
  Sun,
  Monitor,
  Bell,
  BellOff,
  Palette,
  Database,
  Shield,
  User,
  LogOut,
  Download,
  Upload,
  RefreshCw,
  Trash2,
  Save,
} from "lucide-react";

export default function AdminSettings() {
  const [isOpen, setIsOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [settings, setSettings] = useState({
    dashboard: {
      autoRefresh: true,
      refreshInterval: 30,
      compactMode: false,
      showWelcome: true,
      darkMode: false,
      sidebarCollapsed: false,
    },
    display: {
      itemsPerPage: 10,
      showImages: true,
      showDescriptions: true,
      currency: "USD",
      dateFormat: "MM/DD/YYYY",
    },
    security: {
      sessionTimeout: 60,
      requirePasswordChange: false,
      loginNotifications: true,
      auditLog: true,
    },
    system: {
      cacheEnabled: true,
      cacheDuration: 300,
      autoBackup: true,
      backupFrequency: "daily",
      maintenanceMode: false,
    },
  });

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("adminSettings");
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem("adminSettings", JSON.stringify(settings));
    // In a real app, this would also save to the backend
    alert("Settings saved successfully!");
  };

  const resetSettings = () => {
    const defaultSettings = {
      dashboard: {
        autoRefresh: true,
        refreshInterval: 30,
        compactMode: false,
        showWelcome: true,
        darkMode: false,
        sidebarCollapsed: false,
      },
      display: {
        itemsPerPage: 10,
        showImages: true,
        showDescriptions: true,
        currency: "USD",
        dateFormat: "MM/DD/YYYY",
      },
      security: {
        sessionTimeout: 60,
        requirePasswordChange: false,
        loginNotifications: true,
        auditLog: true,
      },
      system: {
        cacheEnabled: true,
        cacheDuration: 300,
        autoBackup: true,
        backupFrequency: "daily",
        maintenanceMode: false,
      },
    };
    setSettings(defaultSettings);
    localStorage.setItem("adminSettings", JSON.stringify(defaultSettings));
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = `admin-settings-${Date.now()}.json`;

    const linkElement = document.createElement("a");
    linkElement.setAttribute("href", dataUri);
    linkElement.setAttribute("download", exportFileDefaultName);
    linkElement.click();
  };

  const importSettings = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const importedSettings = JSON.parse(e.target.result);
            setSettings(importedSettings);
            localStorage.setItem(
              "adminSettings",
              JSON.stringify(importedSettings)
            );
            alert("Settings imported successfully!");
          } catch (error) {
            alert("Error importing settings. Please check the file format.");
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const updateSetting = (category, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  return (
    <>
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <Settings className="w-5 h-5 text-neutral-600" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-56" sideOffset={5}>
          <DropdownMenuLabel>Admin Settings</DropdownMenuLabel>
          <DropdownMenuSeparator />

          {/* Quick Actions */}
          <DropdownMenuItem onClick={() => setSettingsDialogOpen(true)}>
            <Settings className="w-4 h-4 mr-2" />
            Preferences
          </DropdownMenuItem>

          <DropdownMenuItem onClick={exportSettings}>
            <Download className="w-4 h-4 mr-2" />
            Export Settings
          </DropdownMenuItem>

          <DropdownMenuItem onClick={importSettings}>
            <Upload className="w-4 h-4 mr-2" />
            Import Settings
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={() => (window.location.href = "/admin/profile")}
          >
            <User className="w-4 h-4 mr-2" />
            Profile
          </DropdownMenuItem>

          <DropdownMenuItem
            onClick={() => (window.location.href = "/api/auth/signout")}
            className="text-red-600 dark:text-red-400"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Settings Dialog */}
      <Dialog open={settingsDialogOpen} onOpenChange={setSettingsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Admin Preferences
            </DialogTitle>
            <DialogDescription>
              Configure your admin dashboard settings and preferences.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Display Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Display & Layout
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-images">Show Car Images</Label>
                  <Switch
                    id="show-images"
                    checked={settings.display.showImages}
                    onCheckedChange={(checked) =>
                      updateSetting("display", "showImages", checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-descriptions">Show Descriptions</Label>
                  <Switch
                    id="show-descriptions"
                    checked={settings.display.showDescriptions}
                    onCheckedChange={(checked) =>
                      updateSetting("display", "showDescriptions", checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="items-per-page">Items Per Page</Label>
                  <Select
                    value={settings.display.itemsPerPage.toString()}
                    onValueChange={(value) =>
                      updateSetting("display", "itemsPerPage", parseInt(value))
                    }
                  >
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5</SelectItem>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="25">25</SelectItem>
                      <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={settings.display.currency}
                    onValueChange={(value) =>
                      updateSetting("display", "currency", value)
                    }
                  >
                    <SelectTrigger className="w-20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD</SelectItem>
                      <SelectItem value="EUR">EUR</SelectItem>
                      <SelectItem value="GBP">GBP</SelectItem>
                      <SelectItem value="CAD">CAD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Dashboard Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Dashboard
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="auto-refresh">Auto Refresh</Label>
                  <Switch
                    id="auto-refresh"
                    checked={settings.dashboard.autoRefresh}
                    onCheckedChange={(checked) =>
                      updateSetting("dashboard", "autoRefresh", checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="refresh-interval">
                    Refresh Interval (seconds)
                  </Label>
                  <Select
                    value={settings.dashboard.refreshInterval.toString()}
                    onValueChange={(value) =>
                      updateSetting(
                        "dashboard",
                        "refreshInterval",
                        parseInt(value)
                      )
                    }
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10s</SelectItem>
                      <SelectItem value="30">30s</SelectItem>
                      <SelectItem value="60">1m</SelectItem>
                      <SelectItem value="300">5m</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="compact-mode">Compact Mode</Label>
                  <Switch
                    id="compact-mode"
                    checked={settings.dashboard.compactMode}
                    onCheckedChange={(checked) =>
                      updateSetting("dashboard", "compactMode", checked)
                    }
                  />
                </div>
              </div>
            </div>

            {/* Security Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="session-timeout">
                    Session Timeout (minutes)
                  </Label>
                  <Select
                    value={settings.security.sessionTimeout.toString()}
                    onValueChange={(value) =>
                      updateSetting(
                        "security",
                        "sessionTimeout",
                        parseInt(value)
                      )
                    }
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30m</SelectItem>
                      <SelectItem value="60">1h</SelectItem>
                      <SelectItem value="120">2h</SelectItem>
                      <SelectItem value="480">8h</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="require-password-change">
                    Require Password Change
                  </Label>
                  <Switch
                    id="require-password-change"
                    checked={settings.security.requirePasswordChange}
                    onCheckedChange={(checked) =>
                      updateSetting(
                        "security",
                        "requirePasswordChange",
                        checked
                      )
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="login-notifications">
                    Login Notifications
                  </Label>
                  <Switch
                    id="login-notifications"
                    checked={settings.security.loginNotifications}
                    onCheckedChange={(checked) =>
                      updateSetting("security", "loginNotifications", checked)
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="audit-log">Enable Audit Log</Label>
                  <Switch
                    id="audit-log"
                    checked={settings.security.auditLog}
                    onCheckedChange={(checked) =>
                      updateSetting("security", "auditLog", checked)
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={resetSettings}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button variant="outline" size="sm" onClick={exportSettings}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => setSettingsDialogOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={saveSettings}>
                <Save className="w-4 h-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
