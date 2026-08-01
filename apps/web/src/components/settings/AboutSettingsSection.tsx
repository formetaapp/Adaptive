'use client';

import { RotateCcw, ExternalLink, Github, FileText, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * AboutSettingsSection — UI_SPECIFICATION.md §18.2.6
 *
 * App version, engine version, update channel, links to docs/community/
 * bug reports/privacy/terms, credits, open-source licenses.
 */

const APP_VERSION = '0.1.0';
const ENGINE_VERSION = '0.1.0-mvp';

export function AboutSettingsSection() {
  return (
    <div className="flex flex-col gap-5 py-2">
      {/* App info */}
      <section className="flex flex-col gap-3 rounded-md border border-border-subtle bg-surface p-4">
        <div className="flex items-center gap-3">
          {/* Logo mark */}
          <svg width="40" height="40" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M16 4L4 28H10L16 14L22 28H28L16 4Z" fill="var(--accent)" />
            <path d="M12 22H20" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div className="flex flex-col">
            <h3 className="font-display text-lg font-bold text-text-primary">Aether Studio</h3>
            <p className="text-xs text-text-muted">The Canva of game development.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex flex-col gap-0.5">
            <span className="text-2xs uppercase tracking-wide text-text-muted">App Version</span>
            <span className="font-mono text-text-primary">v{APP_VERSION}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-2xs uppercase tracking-wide text-text-muted">Engine</span>
            <span className="font-mono text-text-primary">v{ENGINE_VERSION}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-2xs uppercase tracking-wide text-text-muted">Update Channel</span>
            <span className="text-text-primary">Stable</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-2xs uppercase tracking-wide text-text-muted">License</span>
            <span className="text-text-primary">Proprietary</span>
          </div>
        </div>
        <Button variant="secondary" size="sm" disabled>
          <RotateCcw className="h-3.5 w-3.5" /> Check for Updates
        </Button>
      </section>

      {/* Links */}
      <section className="flex flex-col gap-1">
        <h4 className="font-display text-sm font-semibold text-text-primary">Links</h4>
        <LinkRow icon={FileText} label="Documentation" href="https://aether.studio/docs" />
        <LinkRow icon={Github} label="Community" href="https://aether.studio/community" />
        <LinkRow icon={Shield} label="Privacy Policy" href="https://aether.studio/privacy" />
        <LinkRow icon={FileText} label="Terms of Service" href="https://aether.studio/terms" />
        <LinkRow icon={ExternalLink} label="Report a Bug" href="https://aether.studio/bugs" />
      </section>

      {/* Credits */}
      <section className="flex flex-col gap-1">
        <h4 className="font-display text-sm font-semibold text-text-primary">Credits</h4>
        <p className="text-xs text-text-secondary">
          Aether Studio is built with Next.js, React, Tailwind CSS, Radix UI, Lucide, Zustand, and
          the open-source community.
        </p>
        <Button variant="ghost" size="sm" disabled>
          View Open Source Licenses
        </Button>
      </section>

      <p className="text-center text-2xs text-text-muted">© 2026 Aether Studio. All rights reserved.</p>
    </div>
  );
}

function LinkRow({
  icon: Icon,
  label,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-text-secondary transition-colors duration-fast hover:bg-surface-hover hover:text-text-primary focus-visible:outline-none focus-visible:shadow-focus"
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span className="flex-1">{label}</span>
      <ExternalLink className="h-3 w-3 text-text-muted" aria-hidden="true" />
    </a>
  );
}
