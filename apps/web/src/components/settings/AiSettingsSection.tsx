'use client';

import { useSettingsStore } from '@/stores/settingsStore';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SettingRow } from '@/components/settings/SettingRow';
import type { AiSettings } from '@/stores/settingsStore';

/**
 * AiSettingsSection — UI_SPECIFICATION.md §18.2.5
 *
 * AI model preference, auto-execute safe plans, context inclusion,
 * voice input. AI itself ships in Milestone 5.
 */

const MODEL_OPTIONS: ReadonlyArray<{ value: AiSettings['modelPreference']; label: string; hint: string }> = [
  { value: 'auto', label: 'Auto', hint: 'Best available model per task' },
  { value: 'best', label: 'Best quality', hint: 'Always use highest-quality model' },
  { value: 'fastest', label: 'Fastest', hint: 'Prefer speed over quality' },
  { value: 'local', label: 'Local only', hint: 'Only use on-device models (privacy-first)' },
];

export function AiSettingsSection() {
  const {
    modelPreference,
    autoExecuteSafePlans,
    includeSelectionInContext,
    includeRecentEditsInContext,
    voiceInput,
    updateAi,
  } = useSettingsStore();

  return (
    <div className="flex flex-col gap-5 py-2">
      {/* AI status banner */}
      <div className="flex items-center gap-2 rounded-md border border-accent/40 bg-accent-tint px-3 py-2 text-xs text-text-primary">
        <Sparkles className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span>AI features ship in Milestone 5. Configure your preferences now — they'll apply when AI launches.</span>
      </div>

      {/* Model preference */}
      <section className="flex flex-col gap-2">
        <Label>Model Preference</Label>
        <div className="grid grid-cols-2 gap-2">
          {MODEL_OPTIONS.map((opt) => {
            const isActive = modelPreference === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateAi({ modelPreference: opt.value })}
                aria-pressed={isActive}
                className={cn(
                  'flex flex-col items-start gap-0.5 rounded-md border p-2.5 text-left transition-colors duration-fast',
                  'focus-visible:outline-none focus-visible:shadow-focus',
                  isActive
                    ? 'border-accent bg-accent-tint'
                    : 'border-border-subtle bg-surface hover:bg-surface-hover'
                )}
              >
                <span className="text-sm font-medium text-text-primary">{opt.label}</span>
                <span className="text-2xs text-text-muted">{opt.hint}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Auto-execute safe plans */}
      <SettingRow
        label="Auto-execute safe plans"
        hint="When on, low-risk AI plans skip the review dialog and execute immediately."
      >
        <Switch
          checked={autoExecuteSafePlans}
          onCheckedChange={(v) => updateAi({ autoExecuteSafePlans: v })}
          aria-label="Auto-execute safe plans"
        />
      </SettingRow>

      {/* Include selection in context */}
      <SettingRow
        label="Include selection in context"
        hint="Send the currently-selected node to the AI when generating plans."
      >
        <Switch
          checked={includeSelectionInContext}
          onCheckedChange={(v) => updateAi({ includeSelectionInContext: v })}
          aria-label="Include selection in context"
        />
      </SettingRow>

      {/* Include recent edits in context */}
      <SettingRow
        label="Include recent edits in context"
        hint="Send your last 20 actions to the AI for better suggestions."
      >
        <Switch
          checked={includeRecentEditsInContext}
          onCheckedChange={(v) => updateAi({ includeRecentEditsInContext: v })}
          aria-label="Include recent edits in context"
        />
      </SettingRow>

      {/* Voice input */}
      <SettingRow
        label="Voice input"
        hint="Use your microphone to dictate AI prompts (uses Web Speech API)."
      >
        <Switch
          checked={voiceInput}
          onCheckedChange={(v) => updateAi({ voiceInput: v })}
          aria-label="Voice input"
        />
      </SettingRow>
    </div>
  );
}
