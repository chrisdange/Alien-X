"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Settings,
  Layout,
  Maximize2,
  Minimize2,
  ChevronUp,
  ChevronDown,
  Grid3X3,
  LayoutDashboard,
  BarChart3,
  Users,
  Save,
  RotateCcw
} from "lucide-react";

export default function DashboardCustomization({ 
  onPresetChange, 
  onLayoutChange, 
  currentPreset = "overview" 
}) {
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [widgetSizes, setWidgetSizes] = useState({
    stats: "normal",
    activity: "normal", 
    analytics: "expanded",
    stock: "compact"
  });
  const [collapsedSections, setCollapsedSections] = useState(new Set());

  const presets = [
    { 
      id: "overview", 
      name: "Overview", 
      icon: LayoutDashboard,
      description: "Balanced view of all metrics"
    },
    { 
      id: "analytics", 
      name: "Analytics Focus", 
      icon: BarChart3,
      description: "Emphasis on charts and data"
    },
    { 
      id: "operations", 
      name: "Operations", 
      icon: Users,
      description: "Focus on bookings and activity"
    }
  ];

  const sizeOptions = [
    { value: "compact", label: "Compact", icon: Minimize2 },
    { value: "normal", label: "Normal", icon: Grid3X3 },
    { value: "expanded", label: "Expanded", icon: Maximize2 }
  ];

  const toggleSection = (sectionId) => {
    const newCollapsed = new Set(collapsedSections);
    if (newCollapsed.has(sectionId)) {
      newCollapsed.delete(sectionId);
    } else {
      newCollapsed.add(sectionId);
    }
    setCollapsedSections(newCollapsed);
  };

  const changeWidgetSize = (widgetId, size) => {
    setWidgetSizes(prev => ({
      ...prev,
      [widgetId]: size
    }));
  };

  const saveCustomization = () => {
    // Save to localStorage or API
    localStorage.setItem('dashboardCustomization', JSON.stringify({
      preset: currentPreset,
      widgetSizes,
      collapsedSections: Array.from(collapsedSections)
    }));
    setIsCustomizing(false);
  };

  const resetToDefault = () => {
    setWidgetSizes({
      stats: "normal",
      activity: "normal",
      analytics: "expanded", 
      stock: "compact"
    });
    setCollapsedSections(new Set());
    onPresetChange("overview");
  };

  return (
    <div className="mb-6 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl rounded-2xl border border-neutral-200/50 dark:border-neutral-700/50 shadow-lg">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h3 className="text-lg font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
              <Layout className="w-5 h-5" />
              Dashboard Layout
            </h3>
            
            {/* Preset Selector */}
            <Select value={currentPreset} onValueChange={onPresetChange}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {presets.map((preset) => {
                  const Icon = preset.icon;
                  return (
                    <SelectItem key={preset.id} value={preset.id}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{preset.name}</div>
                          <div className="text-xs text-neutral-500">{preset.description}</div>
                        </div>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-2">
            {/* Customization Toggle */}
            <Button
              variant={isCustomizing ? "default" : "outline"}
              size="sm"
              onClick={() => setIsCustomizing(!isCustomizing)}
            >
              <Settings className="w-4 h-4 mr-2" />
              {isCustomizing ? "Customizing" : "Customize"}
            </Button>

            {isCustomizing && (
              <>
                <Button variant="outline" size="sm" onClick={saveCustomization}>
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </Button>
                <Button variant="outline" size="sm" onClick={resetToDefault}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Customization Controls */}
        {isCustomizing && (
          <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Widget Size Controls */}
              {Object.entries(widgetSizes).map(([widgetId, currentSize]) => (
                <div key={widgetId} className="space-y-2">
                  <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 capitalize">
                    {widgetId} Widget
                  </label>
                  <Select value={currentSize} onValueChange={(size) => changeWidgetSize(widgetId, size)}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sizeOptions.map((option) => {
                        const Icon = option.icon;
                        return (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center gap-2">
                              <Icon className="w-4 h-4" />
                              {option.label}
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              ))}
            </div>

            {/* Section Collapse Controls */}
            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <h4 className="text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-3">
                Section Visibility
              </h4>
              <div className="flex flex-wrap gap-2">
                {["stats", "activity", "analytics", "bookings"].map((section) => (
                  <Button
                    key={section}
                    variant={collapsedSections.has(section) ? "outline" : "default"}
                    size="sm"
                    onClick={() => toggleSection(section)}
                    className="capitalize"
                  >
                    {collapsedSections.has(section) ? (
                      <ChevronDown className="w-4 h-4 mr-2" />
                    ) : (
                      <ChevronUp className="w-4 h-4 mr-2" />
                    )}
                    {section}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Current Configuration Display */}
        <div className="mt-4 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-400">
          <span>Current:</span>
          <Badge variant="secondary">
            {presets.find(p => p.id === currentPreset)?.name || "Custom"}
          </Badge>
          {collapsedSections.size > 0 && (
            <Badge variant="outline">
              {collapsedSections.size} section{collapsedSections.size !== 1 ? 's' : ''} collapsed
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
