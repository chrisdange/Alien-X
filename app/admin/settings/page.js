"use client";

import { useState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/seperator";
import {
  Settings,
  Monitor,
  Palette,
  Shield,
  Database,
  Save,
  RefreshCw,
  Download,
  Upload,
  Sun,
  Moon,
  Laptop,
} from "lucide-react";

export default function AdminSettingsPage() {
  const [mounted, setMounted] = useState(false);
  const [settings, setSettings] = useState({
    dashboard: {
      autoRefresh: true,
      refreshInterval: 30,
      compactMode: false,
      showWelcome: true,
      sidebarCollapsed: false,
    },
    display: {
      itemsPerPage: 10,
      showImages: true,
      showDescriptions: true,
      currency: "USD",
      dateFormat: "MM/DD/YYYY",
      timeFormat: "12h",
    },
    security: {
      sessionTimeout: 60,
      requirePasswordChange: false,
      loginNotifications: true,
      auditLog: true,
      twoFactorAuth: false,
    },
    system: {
      cacheEnabled: true,
      cacheDuration: 300,
      autoBackup: true,
      backupFrequency: "daily",
      maintenanceMode: false,
      debugMode: false,
    },
  });

  // Set mounted to prevent hydration issues
  useEffect(() => {
    setMounted(true);
  }, []);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("adminSettings");
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (error) {
        console.error("Error loading settings:", error);
      }
    }
  }, []);

  const saveSettings = () => {
    try {
      localStorage.setItem("adminSettings", JSON.stringify(settings));
      // In a real app, this would also save to the backend
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Error saving settings. Please try again.");
    }
  };

  const resetSettings = () => {
    const defaultSettings = {
      dashboard: {
        autoRefresh: true,
        refreshInterval: 30,
        compactMode: false,
        showWelcome: true,
        sidebarCollapsed: false,
      },
      display: {
        itemsPerPage: 10,
        showImages: true,
        showDescriptions: true,
        currency: "USD",
        dateFormat: "MM/DD/YYYY",
        timeFormat: "12h",
      },
      security: {
        sessionTimeout: 60,
        requirePasswordChange: false,
        loginNotifications: true,
        auditLog: true,
        twoFactorAuth: false,
      },
      system: {
        cacheEnabled: true,
        cacheDuration: 300,
        autoBackup: true,
        backupFrequency: "daily",
        maintenanceMode: false,
        debugMode: false,
      },
    };
    setSettings(defaultSettings);
    localStorage.setItem("adminSettings", JSON.stringify(defaultSettings));
    alert("Settings reset to defaults!");
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri =
      "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);
    const exportFileDefaultName = "admin-settings.json";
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            <Settings className="w-8 h-8" />
            Admin Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Configure your admin dashboard preferences and system settings
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={exportSettings}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline" onClick={importSettings}>
            <Upload className="w-4 h-4 mr-2" />
            Import
          </Button>
          <Button variant="outline" onClick={resetSettings}>
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={saveSettings}>
            <Save className="w-4 h-4 mr-2" />
            Save Settings
          </Button>
        </div>
      </div>

      <Separator />

      {/* Settings Tabs */}
      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard" className="flex items-center gap-2">
            <Monitor className="w-4 h-4" />
            Dashboard
          </TabsTrigger>
          <TabsTrigger value="display" className="flex items-center gap-2">
            <Palette className="w-4 h-4" />
            Display
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            System
          </TabsTrigger>
        </TabsList>

        {/* Dashboard Settings */}
        <TabsContent value="dashboard">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="w-5 h-5" />
                Dashboard Preferences
              </CardTitle>
              <CardDescription>
                Configure how your admin dashboard behaves and displays
                information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-refresh">Auto Refresh</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Automatically refresh dashboard data
                    </p>
                  </div>
                  <Switch
                    id="auto-refresh"
                    checked={settings.dashboard.autoRefresh}
                    onCheckedChange={(checked) =>
                      updateSetting("dashboard", "autoRefresh", checked)
                    }
                  />
                </div>

                <div className="space-y-2">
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
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 seconds</SelectItem>
                      <SelectItem value="30">30 seconds</SelectItem>
                      <SelectItem value="60">1 minute</SelectItem>
                      <SelectItem value="300">5 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="compact-mode">Compact Mode</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Use compact layout for more data density
                    </p>
                  </div>
                  <Switch
                    id="compact-mode"
                    checked={settings.dashboard.compactMode}
                    onCheckedChange={(checked) =>
                      updateSetting("dashboard", "compactMode", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-welcome">Show Welcome Message</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Display welcome message on dashboard
                    </p>
                  </div>
                  <Switch
                    id="show-welcome"
                    checked={settings.dashboard.showWelcome}
                    onCheckedChange={(checked) =>
                      updateSetting("dashboard", "showWelcome", checked)
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Display Settings */}
        <TabsContent value="display">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Display & Layout
              </CardTitle>
              <CardDescription>
                Customize how data is displayed throughout the admin interface
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="items-per-page">Items Per Page</Label>
                  <Select
                    value={settings.display.itemsPerPage.toString()}
                    onValueChange={(value) =>
                      updateSetting("display", "itemsPerPage", parseInt(value))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5">5 items</SelectItem>
                      <SelectItem value="10">10 items</SelectItem>
                      <SelectItem value="25">25 items</SelectItem>
                      <SelectItem value="50">50 items</SelectItem>
                      <SelectItem value="100">100 items</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={settings.display.currency}
                    onValueChange={(value) =>
                      updateSetting("display", "currency", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">USD ($)</SelectItem>
                      <SelectItem value="EUR">EUR (€)</SelectItem>
                      <SelectItem value="GBP">GBP (£)</SelectItem>
                      <SelectItem value="CAD">CAD (C$)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date-format">Date Format</Label>
                  <Select
                    value={settings.display.dateFormat}
                    onValueChange={(value) =>
                      updateSetting("display", "dateFormat", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time-format">Time Format</Label>
                  <Select
                    value={settings.display.timeFormat}
                    onValueChange={(value) =>
                      updateSetting("display", "timeFormat", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12h">12 Hour</SelectItem>
                      <SelectItem value="24h">24 Hour</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-images">Show Car Images</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Display car images in listings
                    </p>
                  </div>
                  <Switch
                    id="show-images"
                    checked={settings.display.showImages}
                    onCheckedChange={(checked) =>
                      updateSetting("display", "showImages", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="show-descriptions">Show Descriptions</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Display detailed descriptions
                    </p>
                  </div>
                  <Switch
                    id="show-descriptions"
                    checked={settings.display.showDescriptions}
                    onCheckedChange={(checked) =>
                      updateSetting("display", "showDescriptions", checked)
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Security & Privacy
              </CardTitle>
              <CardDescription>
                Configure security settings and access controls
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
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
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="60">1 hour</SelectItem>
                      <SelectItem value="120">2 hours</SelectItem>
                      <SelectItem value="480">8 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="two-factor">
                      Two-Factor Authentication
                    </Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Require 2FA for admin access
                    </p>
                  </div>
                  <Switch
                    id="two-factor"
                    checked={settings.security.twoFactorAuth}
                    onCheckedChange={(checked) =>
                      updateSetting("security", "twoFactorAuth", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="password-change">
                      Require Password Change
                    </Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Force password change on next login
                    </p>
                  </div>
                  <Switch
                    id="password-change"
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
                  <div>
                    <Label htmlFor="login-notifications">
                      Login Notifications
                    </Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Send alerts for new logins
                    </p>
                  </div>
                  <Switch
                    id="login-notifications"
                    checked={settings.security.loginNotifications}
                    onCheckedChange={(checked) =>
                      updateSetting("security", "loginNotifications", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="audit-log">Audit Logging</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Log all admin actions
                    </p>
                  </div>
                  <Switch
                    id="audit-log"
                    checked={settings.security.auditLog}
                    onCheckedChange={(checked) =>
                      updateSetting("security", "auditLog", checked)
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Settings */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                System Configuration
              </CardTitle>
              <CardDescription>
                Configure system-level settings and maintenance options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="cache-duration">
                    Cache Duration (seconds)
                  </Label>
                  <Input
                    id="cache-duration"
                    type="number"
                    value={settings.system.cacheDuration}
                    onChange={(e) =>
                      updateSetting(
                        "system",
                        "cacheDuration",
                        parseInt(e.target.value)
                      )
                    }
                    min="60"
                    max="3600"
                  />
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    How long to cache data (60-3600 seconds)
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="backup-frequency">Backup Frequency</Label>
                  <Select
                    value={settings.system.backupFrequency}
                    onValueChange={(value) =>
                      updateSetting("system", "backupFrequency", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Hourly</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="cache-enabled">Enable Caching</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Use caching to improve performance
                    </p>
                  </div>
                  <Switch
                    id="cache-enabled"
                    checked={settings.system.cacheEnabled}
                    onCheckedChange={(checked) =>
                      updateSetting("system", "cacheEnabled", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="auto-backup">Auto Backup</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Automatically backup data
                    </p>
                  </div>
                  <Switch
                    id="auto-backup"
                    checked={settings.system.autoBackup}
                    onCheckedChange={(checked) =>
                      updateSetting("system", "autoBackup", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="maintenance-mode">Maintenance Mode</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Put system in maintenance mode
                    </p>
                  </div>
                  <Switch
                    id="maintenance-mode"
                    checked={settings.system.maintenanceMode}
                    onCheckedChange={(checked) =>
                      updateSetting("system", "maintenanceMode", checked)
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="debug-mode">Debug Mode</Label>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Enable detailed logging and debugging
                    </p>
                  </div>
                  <Switch
                    id="debug-mode"
                    checked={settings.system.debugMode}
                    onCheckedChange={(checked) =>
                      updateSetting("system", "debugMode", checked)
                    }
                  />
                </div>
              </div>

              {/* System Information */}
              <div className="space-y-4 pt-6 border-t">
                <h3 className="text-lg font-semibold">System Information</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">
                      Version
                    </Label>
                    <p className="font-mono">v1.0.0</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">
                      Environment
                    </Label>
                    <p className="font-mono">Development</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">
                      Last Backup
                    </Label>
                    <p className="font-mono">2024-01-15 14:30:00</p>
                  </div>
                  <div>
                    <Label className="text-gray-500 dark:text-gray-400">
                      Uptime
                    </Label>
                    <p className="font-mono">2 days, 14 hours</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
