// Design token taxonomy — minimalist house style
// Single accent: refined teal (primary-500 ≈ #0d9488)
// Neutral ramp: OKLCH-derived with a barely-perceptible warm whisper
// All semantic role tokens are alpha-capable via space-separated RGB channels

const tokens = {
  light: {
    colors: {
      // ── Semantic role tokens (alpha-capable RGB channels) ──
      '--color-background': '255 255 255',
      '--color-surface': '255 255 255',
      '--color-surface-raised': '249 250 250',
      '--color-foreground': '17 24 39',
      '--color-foreground-muted': '107 114 128',
      '--color-border': '229 231 235',
      '--color-ring': '13 148 136',

      // ── Primary scale (refined teal) ──
      '--color-primary-50': '240 253 250',
      '--color-primary-100': '12 133 122',
      '--color-primary-200': '15 118 110',
      '--color-primary-300': '17 94 89',
      '--color-primary-400': '19 78 74',
      '--color-primary-500': '13 148 136',
      '--color-primary-600': '45 212 191',
      '--color-primary-700': '94 234 212',
      '--color-primary-800': '153 246 228',
      '--color-primary-900': '204 251 241',
      '--color-primary-950': '240 253 250',

      // ── Secondary scale (muted warm-grey, adjusted for dark) ──
      '--color-secondary-50': '12 10 10',
      '--color-secondary-100': '28 25 23',
      '--color-secondary-200': '41 37 36',
      '--color-secondary-300': '68 64 60',
      '--color-secondary-400': '87 83 78',
      '--color-secondary-500': '120 113 108',
      '--color-secondary-600': '168 162 158',
      '--color-secondary-700': '214 211 209',
      '--color-secondary-800': '231 229 228',
      '--color-secondary-900': '245 245 244',
      '--color-secondary-950': '250 250 249',

      // ── Neutral scale (adjusted for dark) ──
      '--color-neutral-50': '10 10 10',
      '--color-neutral-100': '23 23 22',
      '--color-neutral-200': '38 38 37',
      '--color-neutral-300': '68 68 67',
      '--color-neutral-400': '87 87 86',
      '--color-neutral-500': '113 113 112',
      '--color-neutral-600': '161 161 160',
      '--color-neutral-700': '212 212 211',
      '--color-neutral-800': '229 229 228',
      '--color-neutral-900': '245 245 244',
      '--color-neutral-950': '250 250 249',

      // ── Status (adjusted for dark) ──
      '--color-success-foreground': '74 222 128',
      '--color-success-background': '5 46 22',
      '--color-warning-foreground': '252 211 77',
      '--color-warning-background': '69 26 3',
      '--color-error-foreground': '252 165 165',
      '--color-error-background': '69 10 10',
      '--color-info-foreground': '147 197 253',
      '--color-info-background': '12 35 64',
    },

    // ── Same spacing, radius, shadow, fontFamily, fontSize, fontWeight, transition as light ──
    spacing: {
      '0': '0px',
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '5': '20px',
      '6': '24px',
      '8': '32px',
      '10': '40px',
      '12': '48px',
      '16': '64px',
      '20': '80px',
      '24': '96px',
    },

    radius: {
      none: '0px',
      sm: '4px',
      DEFAULT: '6px',
      md: '8px',
      lg: '12px',
      full: '9999px',
    },

    shadow: {
      none: 'none',
      overlay:
        '0 4px 12px -2px rgb(0 0 0 / 0.25), 0 2px 4px -1px rgb(0 0 0 / 0.12)',
      modal:
        '0 20px 60px -12px rgb(0 0 0 / 0.40), 0 8px 24px -6px rgb(0 0 0 / 0.20)',
    },

    fontFamily: {
      sans: [
        'Inter',
        'ui-sans-serif',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        '"Noto Sans"',
        'sans-serif',
      ],
      mono: [
        '"JetBrains Mono"',
        'ui-monospace',
        'SFMono-Regular',
        'Menlo',
        'Monaco',
        'Consolas',
        '"Liberation Mono"',
        '"Courier New"',
        'monospace',
      ],
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.5rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '1.75rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '1.2' }],
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
    },

    transitionDuration: {
      DEFAULT: '150ms',
      fast: '120ms',
      normal: '150ms',
      slow: '180ms',
    },
    transitionTimingFunction: {
      DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
    },
  },
};

export default tokens;204 251 241',
      '--color-primary-200': '153 246 228',
      '--color-primary-300': '94 234 212',
      '--color-primary-400': '45 212 191',
      '--color-primary-500': '13 148 136',
      '--color-primary-600': '12 133 122',
      '--color-primary-700': '15 118 110',
      '--color-primary-800': '17 94 89',
      '--color-primary-900': '19 78 74',
      '--color-primary-950': '4 47 47',

      // ── Secondary scale (muted neutral — warm-grey) ──
      '--color-secondary-50': '250 250 249',
      '--color-secondary-100': '245 245 244',
      '--color-secondary-200': '231 229 228',
      '--color-secondary-300': '214 211 209',
      '--color-secondary-400': '168 162 158',
      '--color-secondary-500': '120 113 108',
      '--color-secondary-600': '87 83 78',
      '--color-secondary-700': '68 64 60',
      '--color-secondary-800': '41 37 36',
      '--color-secondary-900': '28 25 23',
      '--color-secondary-950': '12 10 10',

      // ── Neutral scale (OKLCH-derived, whisper of warmth) ──
      '--color-neutral-50': '250 250 249',
      '--color-neutral-100': '245 245 244',
      '--color-neutral-200': '229 229 228',
      '--color-neutral-300': '212 212 211',
      '--color-neutral-400': '161 161 160',
      '--color-neutral-500': '113 113 112',
      '--color-neutral-600': '87 87 86',
      '--color-neutral-700': '68 68 67',
      '--color-neutral-800': '38 38 37',
      '--color-neutral-900': '23 23 22',
      '--color-neutral-950': '10 10 10',

      // ── Status: success (muted green) ──
      '--color-success-foreground': '21 128 61',
      '--color-success-background': '240 253 244',

      // ── Status: warning (muted amber) ──
      '--color-warning-foreground': '180 83 9',
      '--color-warning-background': '255 251 235',

      // ── Status: error (muted red) ──
      '--color-error-foreground': '185 28 28',
      '--color-error-background': '254 242 242',

      // ── Status: info (muted blue) ──
      '--color-info-foreground': '29 78 137',
      '--color-info-background': '239 246 255',
    },

    // ── Spacing (4px base) ──
    spacing: {
      '0': '0px',
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '5': '20px',
      '6': '24px',
      '8': '32px',
      '10': '40px',
      '12': '48px',
      '16': '64px',
      '20': '80px',
      '24': '96px',
    },

    // ── Radius (small, consistent) ──
    radius: {
      none: '0px',
      sm: '4px',
      DEFAULT: '6px',
      md: '8px',
      lg: '12px',
      full: '9999px',
    },

    // ── Shadows (minimal — only for true overlays) ──
    shadow: {
      none: 'none',
      overlay:
        '0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 4px -1px rgb(0 0 0 / 0.04)',
      modal:
        '0 20px 60px -12px rgb(0 0 0 / 0.15), 0 8px 24px -6px rgb(0 0 0 / 0.08)',
    },

    // ── Type scale (modular ~1.25 ratio) ──
    fontFamily: {
      sans: [
        'Inter',
        'ui-sans-serif',
        'system-ui',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        '"Noto Sans"',
        'sans-serif',
      ],
      mono: [
        '"JetBrains Mono"',
        'ui-monospace',
        'SFMono-Regular',
        'Menlo',
        'Monaco',
        'Consolas',
        '"Liberation Mono"',
        '"Courier New"',
        'monospace',
      ],
    },
    fontSize: {
      xs: ['0.75rem', { lineHeight: '1rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.5rem' }],
      lg: ['1.125rem', { lineHeight: '1.75rem' }],
      xl: ['1.25rem', { lineHeight: '1.75rem' }],
      '2xl': ['1.5rem', { lineHeight: '2rem' }],
      '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
      '5xl': ['3rem', { lineHeight: '1.2' }],
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
    },

    // ── Motion (functional, quick) ──
    transitionDuration: {
      DEFAULT: '150ms',
      fast: '120ms',
      normal: '150ms',
      slow: '180ms',
    },
    transitionTimingFunction: {
      DEFAULT: 'cubic-bezier(0.4, 0, 0.2, 1)',
      in: 'cubic-bezier(0.4, 0, 1, 1)',
      out: 'cubic-bezier(0, 0, 0.2, 1)',
    },
  },

  dark: {
    colors: {
      // ── Semantic role tokens ──
      '--color-background': '10 10 10',
      '--color-surface': '20 20 20',
      '--color-surface-raised': '28 28 28',
      '--color-foreground': '245 245 245',
      '--color-foreground-muted': '163 163 163',
      '--color-border': '38 38 38',
      '--color-ring': '45 212 191',

      // ── Primary scale (teal, adjusted for dark) ──
      '--color-primary-50': '4 47 47',
      '--color-primary-100': '