'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Sparkles, LayoutTemplate, FileBox } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TEMPLATES, type TemplateMeta } from '@/lib/project/templates';
import type { NewProjectInput, ProjectType } from '@/types/project';

/**
 * NewProjectDialog — UI_SPECIFICATION.md §15.1
 *
 * Modal wizard for creating a new project. Three start modes:
 * - Blank Project (default)
 * - From Template (template gallery)
 * - AI Prompt (text input + style selector)
 *
 * Type selector (2D / 3D / Mixed), description, resolution.
 */

const STYLES = ['Cartoon', 'Realistic', 'Pixel Art', 'Low Poly', 'Voxel', 'Stylized'] as const;
type Style = (typeof STYLES)[number];

type StartMode = 'blank' | 'template' | 'ai';

interface NewProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Pre-selected type when opening from a quick-action card. */
  presetType?: ProjectType;
  /** Pre-selected start mode when opening from a quick-action card. */
  presetMode?: StartMode;
  onCreate: (input: NewProjectInput) => Promise<void>;
}

const DEFAULT_RESOLUTION = { width: 1920, height: 1080 };

export function NewProjectDialog({
  open,
  onOpenChange,
  presetType,
  presetMode,
  onCreate,
}: NewProjectDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<ProjectType>(presetType ?? '2d');
  const [mode, setMode] = useState<StartMode>(presetMode ?? 'blank');
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateMeta | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiStyle, setAiStyle] = useState<Style>('Cartoon');
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset state when dialog opens/closes
  useEffect(() => {
    if (open) {
      setName('');
      setDescription('');
      setType(presetType ?? '2d');
      setMode(presetMode ?? 'blank');
      setSelectedTemplate(null);
      setAiPrompt('');
      setAiStyle('Cartoon');
      setOrientation('landscape');
      setError(null);
    }
  }, [open, presetType, presetMode]);

  // Auto-generate name when blank based on type
  useEffect(() => {
    if (open && !name) {
      const suggestions = ['Untitled Game', 'My New Game', 'New Project', 'Game Project'];
      setName(suggestions[Math.floor(Math.random() * suggestions.length)]!);
    }
  }, [open, name]);

  const handleSubmit = async () => {
    if (!name.trim()) {
      setError('Project name is required');
      return;
    }
    if (mode === 'template' && !selectedTemplate) {
      setError('Please select a template');
      return;
    }
    if (mode === 'ai' && !aiPrompt.trim()) {
      setError('Please describe your game');
      return;
    }

    setCreating(true);
    setError(null);
    try {
      const input: NewProjectInput = {
        name: name.trim(),
        description: description.trim() || undefined,
        type,
        templateId: mode === 'template' ? selectedTemplate!.id : undefined,
        aiPrompt: mode === 'ai' ? aiPrompt.trim() : undefined,
        settings: {
          targetResolution: {
            width: orientation === 'landscape' ? DEFAULT_RESOLUTION.width : DEFAULT_RESOLUTION.height,
            height: orientation === 'landscape' ? DEFAULT_RESOLUTION.height : DEFAULT_RESOLUTION.width,
          },
        },
      };
      await onCreate(input);
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create project');
    } finally {
      setCreating(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New Project</DialogTitle>
          <DialogDescription>Create a new game with AI, drag-and-drop, and one-click export.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 py-2">
          {/* Project name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="project-name">Project Name</Label>
            <Input
              id="project-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My Awesome Game"
              maxLength={64}
              autoFocus
            />
          </div>

          {/* Type selector */}
          <div className="flex flex-col gap-1.5">
            <Label>Type</Label>
            <div className="grid grid-cols-3 gap-2">
              {(['2d', '3d', 'mixed'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
                  aria-pressed={type === t}
                  className={cn(
                    'flex h-9 items-center justify-center rounded-md border text-sm font-medium transition-colors duration-fast',
                    'focus-visible:outline-none focus-visible:shadow-focus',
                    type === t
                      ? 'border-accent bg-accent-tint text-text-primary'
                      : 'border-border-subtle bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                  )}
                >
                  {t === '2d' ? '2D' : t === '3d' ? '3D' : 'Mixed'}
                </button>
              ))}
            </div>
          </div>

          {/* Description (optional) */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="project-description">Description (optional)</Label>
            <textarea
              id="project-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What's this game about?"
              rows={2}
              maxLength={500}
              className="w-full resize-none rounded-md border border-border-subtle bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus-visible:border-accent focus-visible:outline-none focus-visible:shadow-focus"
            />
          </div>

          {/* Start mode selector */}
          <div className="flex flex-col gap-1.5">
            <Label>Start From</Label>
            <div className="grid grid-cols-3 gap-2">
              <ModeButton
                active={mode === 'blank'}
                onClick={() => setMode('blank')}
                icon={FileBox}
                title="Blank Project"
              />
              <ModeButton
                active={mode === 'template'}
                onClick={() => setMode('template')}
                icon={LayoutTemplate}
                title="Template"
              />
              <ModeButton
                active={mode === 'ai'}
                onClick={() => setMode('ai')}
                icon={Sparkles}
                title="AI Prompt"
              />
            </div>
          </div>

          {/* Conditional: Template gallery */}
          {mode === 'template' && (
            <div className="flex flex-col gap-2">
              <Label>Choose Template</Label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {TEMPLATES.filter((t) => t.type === type || type === 'mixed').map((template) => {
                  const Icon = template.icon;
                  return (
                    <button
                      key={template.id}
                      type="button"
                      onClick={() => setSelectedTemplate(template)}
                      aria-pressed={selectedTemplate?.id === template.id}
                      className={cn(
                        'flex items-center gap-2 rounded-md border p-2.5 text-left transition-colors duration-fast',
                        'focus-visible:outline-none focus-visible:shadow-focus',
                        selectedTemplate?.id === template.id
                          ? 'border-accent bg-accent-tint'
                          : 'border-border-subtle bg-surface hover:bg-surface-hover'
                      )}
                    >
                      <Icon className="h-5 w-5 text-text-secondary shrink-0" />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <p className="truncate text-xs font-medium text-text-primary">{template.name}</p>
                        <p className="text-2xs text-text-muted">{template.estimatedSize}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Conditional: AI prompt */}
          {mode === 'ai' && (
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="ai-prompt">Describe your game</Label>
                <textarea
                  id="ai-prompt"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="Make a 2D platformer where I'm a robot collecting gears in a factory. The art style is retro pixel art with a moody color palette."
                  rows={4}
                  maxLength={2000}
                  className="w-full resize-none rounded-md border border-border-subtle bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus-visible:border-accent focus-visible:outline-none focus-visible:shadow-focus"
                />
                <p className="text-2xs text-text-muted">
                  AI ships in Milestone 5. Your prompt will be saved with the project.
                </p>
              </div>
              <div className="flex flex-col gap-1.5">
                <Label>Style</Label>
                <div className="flex flex-wrap gap-1.5">
                  {STYLES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setAiStyle(s)}
                      aria-pressed={aiStyle === s}
                      className={cn(
                        'rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-fast',
                        'focus-visible:outline-none focus-visible:shadow-focus',
                        aiStyle === s
                          ? 'bg-accent text-text-inverse'
                          : 'bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Resolution + orientation */}
          <div className="flex flex-col gap-1.5">
            <Label>Resolution</Label>
            <div className="flex gap-2">
              <Select
                value={orientation}
                onValueChange={(v) => setOrientation(v as 'landscape' | 'portrait')}
              >
                <SelectTrigger className="flex-1" aria-label="Orientation">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="landscape">Landscape (1920 × 1080)</SelectItem>
                  <SelectItem value="portrait">Portrait (1080 × 1920)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              {error}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="ghost" size="md" onClick={() => onOpenChange(false)} disabled={creating}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={handleSubmit}
            disabled={creating || !name.trim()}
          >
            {creating ? 'Creating…' : 'Create Project'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ModeButton({
  active,
  onClick,
  icon: Icon,
  title,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'flex h-10 items-center justify-center gap-2 rounded-md border text-sm font-medium transition-colors duration-fast',
        'focus-visible:outline-none focus-visible:shadow-focus',
        active
          ? 'border-accent bg-accent-tint text-text-primary'
          : 'border-border-subtle bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary'
      )}
    >
      <Icon className="h-4 w-4" />
      {title}
    </button>
  );
}
