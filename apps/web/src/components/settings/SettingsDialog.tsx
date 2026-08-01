'use client';

import { useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Settings as SettingsIcon,
  Palette,
  SlidersHorizontal,
  Keyboard,
  HardDrive,
  Sparkles,
  Info,
  type LucideIcon,
} from 'lucide-react';
import { useSettingsDialogStore, type SettingsSection } from '@/stores/settingsDialogStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { cn } from '@/lib/utils';
import { GeneralSettingsSection } from '@/components/settings/GeneralSettingsSection';
import { AppearanceSettingsSection } from '@/components/settings/AppearanceSettingsSection';
import { KeybindingsSection } from '@/components/settings/KeybindingsSection';
import { StorageSettingsSection } from '@/components/settings/StorageSettingsSection';
import { AiSettingsSection } from '@/components/settings/AiSettingsSection';
import { AboutSettingsSection } from '@/components/settings/AboutSettingsSection';

/**
 * SettingsDialog — UI_SPECIFICATION.md §18
 *
 * Modal settings with sidebar tabs: General, Appearance, Keybindings,
 * Storage, AI, About. Replaces the simple /settings page for editor
 * use. /settings route still works as a standalone page.
 */

const SECTIONS: ReadonlyArray<{
  id: SettingsSection;
  label: string;
  icon: LucideIcon;
}> = [
  { id: 'general', label: 'General', icon: SettingsIcon },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'editor', label: 'Editor', icon: SlidersHorizontal },
  { id: 'keybindings', label: 'Keyboard', icon: Keyboard },
  { id: 'storage', label: 'Storage', icon: HardDrive },
  { id: 'ai', label: 'AI', icon: Sparkles },
  { id: 'about', label: 'About', icon: Info },
];

export function SettingsDialog() {
  const { isOpen, activeSection, close, setActiveSection } = useSettingsDialogStore();
  const loadSettings = useSettingsStore((s) => s.load);

  // Load settings on first open
  useEffect(() => {
    if (isOpen) void loadSettings();
  }, [isOpen, loadSettings]);

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-w-4xl max-h-[85vh] gap-0 overflow-hidden p-0">
        {/* Visually-hidden title for screen readers */}
        <DialogTitle className="sr-only">Settings</DialogTitle>

        <div className="flex h-[600px] max-h-[85vh]">
          {/* Sidebar */}
          <nav
            className="flex w-48 shrink-0 flex-col gap-0.5 border-r border-border-subtle bg-panel p-2"
            aria-label="Settings sections"
          >
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'flex items-center gap-2 rounded-md px-2.5 py-2 text-sm transition-colors duration-fast',
                    'focus-visible:outline-none focus-visible:shadow-focus',
                    isActive
                      ? 'bg-accent-tint text-accent'
                      : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {section.label}
                </button>
              );
            })}
          </nav>

          {/* Content */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {/* Header */}
            <div className="flex h-[48px] shrink-0 items-center border-b border-border-subtle px-5">
              <h2 className="font-display text-base font-semibold text-text-primary">
                {SECTIONS.find((s) => s.id === activeSection)?.label}
              </h2>
            </div>

            {/* Section body */}
            <div className="flex-1 overflow-y-auto px-5">
              {activeSection === 'general' && <GeneralSettingsSection />}
              {activeSection === 'appearance' && <AppearanceSettingsSection />}
              {activeSection === 'editor' && (
                <div className="py-4 text-sm text-text-muted">
                  Editor preferences moved to General. Use the General tab to configure auto-save,
                  grid, snap, viewport, and other editor behaviors.
                </div>
              )}
              {activeSection === 'keybindings' && <KeybindingsSection />}
              {activeSection === 'storage' && <StorageSettingsSection />}
              {activeSection === 'ai' && <AiSettingsSection />}
              {activeSection === 'about' && <AboutSettingsSection />}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
