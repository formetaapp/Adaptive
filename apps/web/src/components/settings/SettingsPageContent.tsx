'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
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
import { useSettingsStore } from '@/stores/settingsStore';
import { cn } from '@/lib/utils';
import { GeneralSettingsSection } from '@/components/settings/GeneralSettingsSection';
import { AppearanceSettingsSection } from '@/components/settings/AppearanceSettingsSection';
import { KeybindingsSection } from '@/components/settings/KeybindingsSection';
import { StorageSettingsSection } from '@/components/settings/StorageSettingsSection';
import { AiSettingsSection } from '@/components/settings/AiSettingsSection';
import { AboutSettingsSection } from '@/components/settings/AboutSettingsSection';
import type { SettingsSection } from '@/stores/settingsDialogStore';

/**
 * SettingsPageContent — UI_SPECIFICATION.md §18 (standalone route)
 *
 * Same content as SettingsDialog but rendered as a full page.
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

export function SettingsPageContent() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('appearance');
  const loadSettings = useSettingsStore((s) => s.load);

  useEffect(() => {
    void loadSettings();
  }, [loadSettings]);

  return (
    <main
      id="main-content"
      className="min-h-screen bg-app text-text-primary"
    >
      {/* Top bar */}
      <header className="sticky top-0 z-sticky-nav flex h-[48px] items-center gap-3 border-b border-border-subtle bg-panel/95 px-4 backdrop-blur-md">
        <Link
          href="/"
          className="flex h-8 w-8 items-center justify-center rounded-md text-text-secondary transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
          aria-label="Back to dashboard"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <h1 className="font-display text-base font-semibold text-text-primary">Settings</h1>
      </header>

      <div className="mx-auto flex w-full max-w-5xl gap-6 p-6">
        {/* Sidebar */}
        <nav
          className="sticky top-[72px] flex w-48 shrink-0 flex-col gap-0.5 self-start"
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
        <div className="flex-1 overflow-hidden rounded-lg border border-border-subtle bg-panel">
          <div className="flex h-[48px] shrink-0 items-center border-b border-border-subtle px-5">
            <h2 className="font-display text-base font-semibold text-text-primary">
              {SECTIONS.find((s) => s.id === activeSection)?.label}
            </h2>
          </div>
          <div className="px-5 py-4">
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
    </main>
  );
}
