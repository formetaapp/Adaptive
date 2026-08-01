import type { Config } from 'tailwindcss';

// Tailwind 4 — semantic tokens reference CSS variables defined in globals.css.
// All colors resolve via data-theme + data-accent attributes on <html>.
// UI_SPECIFICATION.md §19.1.1 — three layers: primitive, semantic, component.

const config: Config = {
  content: [
    './src/**/*.{ts,tsx}',
    '../../packages/design-tokens/src/**/*.{ts,tsx}',
  ],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    // Breakpoints — UI_SPECIFICATION.md §20.1
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2560px',
    },
    extend: {
      // Font families — UI_SPECIFICATION.md §19.2.1
      fontFamily: {
        ui: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Sora', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Menlo', 'monospace'],
      },
      // Type scale — UI_SPECIFICATION.md §19.2.2 (12-step, 1.25 ratio)
      fontSize: {
        '2xs': ['10px', '14px'],
        xs: ['11px', '16px'],
        sm: ['12px', '18px'],
        base: ['13px', '20px'],
        md: ['14px', '22px'],
        lg: ['16px', '24px'],
        xl: ['18px', '26px'],
        '2xl': ['20px', '28px'],
        '3xl': ['24px', '32px'],
        '4xl': ['32px', '40px'],
        '5xl': ['48px', '56px'],
        '6xl': ['64px', '72px'],
      },
      // Spacing — UI_SPECIFICATION.md §19.3.1
      spacing: {
        px: '1px',
        '0.5': '2px',
        '1.5': '6px',
        '13': '52px',
        '15': '60px',
        '18': '72px',
        '22': '88px',
        '30': '120px',
      },
      // Corner radii — UI_SPECIFICATION.md §19.4
      borderRadius: {
        none: '0px',
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        full: '9999px',
      },
      // Shadows — UI_SPECIFICATION.md §19.5
      boxShadow: {
        sm: '0 1px 2px var(--shadow-color)',
        DEFAULT: '0 2px 8px var(--shadow-color)',
        md: '0 2px 8px var(--shadow-color)',
        lg: '0 8px 24px var(--shadow-color)',
        xl: '0 16px 48px var(--shadow-color)',
        focus: '0 0 0 3px var(--accent-tint)',
      },
      // Motion — UI_SPECIFICATION.md §19.11
      transitionDuration: {
        fast: '100ms',
        base: '160ms',
        slow: '240ms',
        slower: '320ms',
      },
      transitionTimingFunction: {
        'ease-out-quad': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      // Z-index — UI_SPECIFICATION.md §19.12
      zIndex: {
        base: '0',
        sticky: '10',
        dropdown: '100',
        'sticky-nav': '200',
        popover: '300',
        'modal-backdrop': '1000',
        modal: '1001',
        toast: '1100',
        'command-palette': '1200',
      },
      // Colors — all semantic, all reference CSS variables.
      // Never raw hex. UI_SPECIFICATION.md §19.1.1
      colors: {
        // Backgrounds
        app: 'var(--bg-app)',
        panel: 'var(--bg-panel)',
        surface: {
          DEFAULT: 'var(--bg-surface)',
          hover: 'var(--bg-surface-hover)',
          active: 'var(--bg-surface-active)',
        },
        // Borders
        border: {
          DEFAULT: 'var(--border-subtle)',
          subtle: 'var(--border-subtle)',
          strong: 'var(--border-strong)',
          focus: 'var(--border-focus)',
        },
        // Text
        text: {
          primary: 'var(--text-primary)',
          secondary: 'var(--text-secondary)',
          muted: 'var(--text-muted)',
          disabled: 'var(--text-disabled)',
          inverse: 'var(--text-inverse)',
        },
        // Accents — resolves via data-accent attribute
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          active: 'var(--accent-active)',
          tint: 'var(--accent-tint)',
        },
        // Action — always orange, reserved for Play/Record
        action: {
          DEFAULT: 'var(--action)',
          hover: 'var(--action-hover)',
          active: 'var(--action-active)',
          tint: 'var(--action-tint)',
        },
        // Status colors
        success: 'var(--success)',
        warning: 'var(--warning)',
        destructive: {
          DEFAULT: 'var(--destructive)',
          hover: 'var(--destructive-hover)',
          active: 'var(--destructive-active)',
        },
        // Axis colors — standard 3D software convention
        axis: {
          x: 'var(--axis-x)',
          y: 'var(--axis-y)',
          z: 'var(--axis-z)',
        },
      },
      // Density — applied via data-density attribute
      // UI_SPECIFICATION.md §19.3.2
      data: {
        density: {
          compact: 'compact',
          comfortable: 'comfortable',
          spacious: 'spacious',
        },
      },
    },
  },
  plugins: [],
};

export default config;
