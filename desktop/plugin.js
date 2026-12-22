import { host, THEMES_AREA } from '@hermes/plugin-sdk'

// Hermes Portal theme and font stacks from Hermes Desktop 1.0.4.
// Copyright (c) 2025 Nous Research. See LICENSE.
// Source revision: 3158e0779add50282a6fa69e16e4eb2a26a9a623.
// The desktop app still provides the layout, fonts, and components.

const EMOJI_FALLBACK = '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", emoji'
const THAI_SANS_FALLBACK = '"Noto Sans Thai", "Sukhumvit Set", "Thonburi", "Leelawadee UI"'

// The pixel glyphs Hermes uses in Settings for monitor, globe, cloud, and terminal.
const MACHINE_GLYPHS = {
  local: [
    'M4 2h16v2H4zm0 14h16v2H4zM2 4h2v12H2zm18 0h2v12h-2zm-9 14h2v2h-2zm-3 2h8v2H8z',
  ],
  remote: [
    'M6 2h12v2H6zm0 18h12v2H6zM4 4h2v2H4zm5 0h2v2H9zm0 14h2v2H9zm4 0h2v2h-2zM7 6h2v12H7zm8 0h2v12h-2zm-2-2h2v2h-2zm7 0h-2v2h2zM2 6h2v12H2zm20 0h-2v12h2zM4 18h2v2H4zm16 0h-2v2h2z',
    'M3 11h18v2H3z',
  ],
  cloud: [
    'M22 10h-4v2h4v-2Zm2 2h-2v6h2v-6Zm-2 6H2v2h20v-2ZM2 12H0v6h2v-6Zm2-2H2v2h2v-2Zm4-2H4v2h4V8Zm8-4h-6v2h6V4Zm-6 2H8v2h2V6Zm0 4H8v2h2v-2Zm8-4h-2v2h2V6Z',
    'M20 8h-2v4h2V8Zm-2 4h-2v2h2v-2Z',
  ],
  ssh: [
    'M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM6 16h2v2H6zm2-2h2v2H8zm-2-2h2v2H6z',
  ],
}

const theme = {
  // Hermes saves this name as the user's theme selection.
  name: 'portal-baseline',
  label: 'Portal Refined',
  description: 'A simpler sidebar and more room for conversations.',
  // Keep the redesigned shell's built-in Portal tokens and artwork.
  // Hermes also uses this field for its Accent picker. Saving or resetting
  // an accent there can switch to a built-in Portal variant. Edit colors here
  // while developing this theme.
  accentOf: 'portal',
  colors: {
    background: '#f2f2f2',
    foreground: '#171719',
    card: '#fafafa',
    cardForeground: '#171719',
    muted: '#e8e8e8',
    mutedForeground: '#62626b',
    popover: '#fafafa',
    popoverForeground: '#171719',
    primary: '#0000f2',
    primaryForeground: '#f2f2f2',
    secondary: '#e5e5e5',
    secondaryForeground: '#303037',
    accent: '#e8e8e8',
    accentForeground: '#171719',
    border: '#d8d8d8',
    input: '#c5c5c5',
    ring: '#0000f2',
    destructive: '#b3293d',
    destructiveForeground: '#ffffff',
    sidebarBackground: '#eeeeee',
    sidebarBorder: '#d8d8d8',
    userBubble: '#e5e5e5',
    userBubbleBorder: '#d8d8d8'
  },
  darkColors: {
    background: '#07071a',
    foreground: '#f2f2f2',
    card: '#131325',
    cardForeground: '#f2f2f2',
    muted: '#1c1c20',
    mutedForeground: '#a1a1ab',
    popover: '#0d0d1e',
    popoverForeground: '#f2f2f2',
    primary: '#8585ff',
    primaryForeground: '#0e0e10',
    secondary: '#202024',
    secondaryForeground: '#f2f2f2',
    accent: '#242429',
    accentForeground: '#f2f2f2',
    border: '#29292f',
    input: '#383840',
    ring: '#8585ff',
    destructive: '#f0949e',
    destructiveForeground: '#0e0e10',
    sidebarBackground: '#0a0a1a',
    sidebarBorder: '#171727',
    userBubble: '#131325',
    userBubbleBorder: '#131325'
  },
  typography: {
    fontSans: `"Mona Sans", ${THAI_SANS_FALLBACK}, system-ui, sans-serif, ${EMOJI_FALLBACK}`,
    fontUrl: '',
    lineHeight: '1.5',
    letterSpacing: '0'
  },
  // Add redesign overrides to customCSS below. Start with the shell's
  // existing tokens, listed under Design system in the command palette.
  // Palette surfaces only; brand marks and the flat-overlay look belong to the redesigned shell
  // (app/redesign/tokens/color.css), so they follow the shell rather than this skin.
  // `--portal-skin-window` is the redesigned shell's window canvas (rails and band): dark is the pages'
  // and Variation 1's navy #0a0a1a (895/856, 147:7470), light Brand rev's #ededed. The panels are
  // derived from it and from the background above (#07071a, the stage). Nothing outside the
  // redesign reads it.
  customCSS: `
    :root {
      --ui-bg-chrome: var(--theme-background-seed);
      --ui-bg-elevated: var(--theme-elevated-seed);
      --portal-skin-window: #ededed;
    }
    :root.dark {
      --portal-skin-window: #0a0a1a;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) {
      --portal-baseline-header-control-height: 2rem;
      --portal-workspace-inset-top: 0px;
      --portal-workspace-inset-end: 0px;
      --portal-workspace-inset-bottom: var(--portal-status-bar-open-inset);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-contrib-shell]:not([data-auxiliary-window]) [data-slot="layout-cover"] {
      margin-block-start: 0;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="layout-cover"]::before,
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="layout-cover"]::after {
      display: none;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="layout-tree"] {
      border-radius: 0;
      border-block-width: 0;
      border-inline-end-width: 0;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-tree-split] >
      div:has(> [data-zone-pane="sessions"]) + div:has(> [data-zone-pane="workspace"]) >
      [data-sash-overlap="trailing"][aria-orientation="vertical"] > span {
      left: 0;
      width: 1px;
      translate: none;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-contrib-shell]:not([data-auxiliary-window]):has([data-slot="layout-cover"])::after {
      content: "";
      position: fixed;
      z-index: 1;
      inset-inline: 0;
      inset-block-end: 0;
      block-size: var(--portal-workspace-inset-bottom);
      border-block-start: 1px solid var(--portal-stroke-divider);
      background-color: var(--portal-surface-canvas);
      pointer-events: none;
    }
    :root[data-shell="portal"][data-butterbar]:not([data-portal-sheet]) [data-contrib-shell]:not([data-auxiliary-window])::after {
      inset-block-end: var(--portal-notice-strip-height);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="portal-status-bar"] {
      --portal-status-chip-fill: transparent;
      inset-block-end: var(--portal-status-bar-floor);
      inset-inline-end: calc(var(--portal-workspace-inset-end) + .75rem);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="portal-status-bar-chip"] > .approval-mode-off {
      background: transparent;
    }
    :root[data-shell="portal"][data-butterbar]:not([data-portal-sheet]) [data-slot="portal-status-bar"] {
      inset-block-end: calc(var(--portal-notice-strip-height) + var(--portal-status-bar-floor));
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="global-nav"].portal-rail {
      margin-block-end: var(--portal-workspace-inset-bottom);
    }
    :root[data-shell="portal"][data-global-nav-collapsed="true"]:not([data-portal-sheet]):has([data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) button[data-slot="global-nav-badge"]) {
      --portal-rail-reserve: var(--portal-rail-width);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]):has(button[data-slot="global-nav-badge"]) {
      min-inline-size: var(--window-native-start, 0px);
      max-inline-size: none;
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) :is(.portal-nav-row, button[data-slot="global-nav-badge"]) {
      justify-content: center;
      gap: 0;
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) .portal-nav-row :is(.portal-nav-row-label, .portal-nav-row-count) {
      display: none;
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) .portal-rail-plugins {
      margin-inline: calc(-.1875rem - var(--portal-scrollbar-size));
      scrollbar-gutter: stable both-edges;
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) .portal-rail-plugins .portal-nav-row {
      inline-size: auto;
      align-self: stretch;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-tree-group][data-window-top] > [data-panel-header] {
      align-items: center;
      padding-block-end: 1px;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-tree-group][data-window-top] > [data-panel-header] [data-zone-tabstrip] {
      align-self: stretch;
    }
    /* Keep the same gutter on both sides of each horizontal tab. */
    :root[data-shell="portal"] [data-tree-group] > [data-panel-header] [data-zone-tabstrip]
      [data-slot="pane-tab"]:not([data-vertical]) {
      --portal-refined-tab-padding: .75rem;
      padding-inline: var(--portal-refined-tab-padding);

      &[data-closeable] {
        --pane-tab-close-width: 1.125rem;

        & > [data-slot="pane-tab-close"] {
          left: var(--portal-refined-tab-padding);
          right: auto;
          width: var(--pane-tab-close-width);
          opacity: 0;
          pointer-events: none;
        }
        & > [data-slot="pane-tab-close"] > button {
          justify-items: start;
        }
        &:is(:hover, :focus-visible) {
          --portal-refined-tab-icon-opacity: 0;

          & > [data-slot="pane-tab-close"] {
            opacity: 1;
            pointer-events: auto;
          }
        }
        & > .pane-tab-content {
          padding-inline: var(--pane-tab-close-width);
          mask-image: none;
        }
      }
      & > .pane-tab-content > span:first-child:has(+ [data-slot="pane-tab-label"]) {
        margin-inline: 0;

        & > .tab-key-hint-icon > span {
          margin-inline: 0;
        }
      }
      /* Match the close glyph's left edge while keeping its wider hit area. */
      &:dir(ltr) > .pane-tab-content:has(> span:first-child + [data-slot="pane-tab-label"]):not(:has([data-slot="chat-agent-tab-avatar"])) {
        padding-inline: 0;

        & > span:first-child {
          min-inline-size: .6875rem;
          opacity: var(--portal-refined-tab-icon-opacity, 1);
        }
      }
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-tree-group][data-window-top] > [data-panel-header] :is([role="tab"], .portal-chrome-button, .portal-panel-more-tool, button[data-size="icon-xs"]),
    :root[data-shell="portal"]:not([data-portal-sheet]) .portal-sidebar .portal-sidebar-head .portal-sidebar-search-toggle {
      align-self: center;
      block-size: var(--portal-baseline-header-control-height);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) [data-tree-group][data-window-top] > [data-panel-header] :is(.portal-chrome-button, .portal-panel-more-tool, button[data-size="icon-xs"]),
    :root[data-shell="portal"]:not([data-portal-sheet]) .portal-sidebar .portal-sidebar-head .portal-sidebar-search-toggle {
      inline-size: var(--portal-baseline-header-control-height);
    }
    .portal-overview .portal-overview-name {
      font-size: calc(var(--portal-type-display-xl-size) * .7);
      font-weight: 700;
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) .portal-sidebar-head {
      position: relative;
      align-items: center;
      flex-wrap: nowrap;
      block-size: var(--portal-chat-bar-height);
      padding-block: 0 1px;
      padding-inline-end: var(--portal-sidebar-gutter);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) .portal-sidebar-head .portal-sidebar-wordmark {
      color: var(--portal-nav-ink-active);
      font-family: var(--portal-font-body);
      font-size: var(--portal-type-ui-size);
      font-weight: var(--font-weight-medium);
      letter-spacing: 0;
      line-height: var(--dt-line-height, 1.55);
    }
    :root[data-shell="portal"]:not([data-portal-sheet]) .portal-sidebar-head::after {
      content: "";
      position: absolute;
      inset: auto 0 0;
      height: 1px;
      background-color: var(--portal-stroke-divider);
      pointer-events: none;
    }
    .portal-sidebar [data-slot="sidebar-section-label"] :is(.portal-section-count, .portal-section-chevron),
    .portal-sidebar [data-slot="agent-section"] > .portal-section-header > .portal-section-title,
    .portal-sidebar [data-slot="gateway-heading"] :is(.portal-machine-count, .portal-device-caret, .portal-device-add),
    .portal-sidebar-content > [data-slot="new-session-split"],
    .portal-sidebar .portal-hidden-heading > :is(.portal-hidden-count, svg) {
      display: none;
    }
    .portal-sidebar [data-slot="agent-section"] > .portal-section-header {
      padding-block: 0;
    }
    .portal-sidebar [data-slot="agent-section"] > .portal-section-header > .portal-section-action {
      margin-block: 0;
    }
    .portal-sidebar {
      --portal-sidebar-avatar-inset: calc(var(--portal-sidebar-gutter) + var(--portal-sidebar-agent-pad-start));
      --portal-sidebar-leading-icon-offset: .625rem;
      --portal-sidebar-trailing-action-size: 1.75rem;
      /* The 1rem glyph is centered in a 1.75rem button. */
      --portal-sidebar-trailing-action-inset: calc(var(--portal-sidebar-avatar-inset) - .375rem);
      --portal-sidebar-trailing-icon-center: calc(var(--portal-sidebar-trailing-action-inset) + var(--portal-sidebar-trailing-action-size) / 2);
    }
    @supports (inset-inline-start: anchor(start)) and (anchor-scope: --chats-header-actions) {
      .portal-sidebar-content {
        position: relative;
        anchor-scope: --chats-header-actions;
      }
      .portal-sidebar-head > [data-slot="portal-sidebar-head-actions"] {
        anchor-name: --chats-header-actions;
      }
      .portal-sidebar-content:has(> .portal-sidebar-sections:not([hidden]) > [data-slot="agent-section"] > .portal-section-header > .portal-section-action > :is([data-pixel-icon="message-plus"], .tabler-icon-message-2-plus))
        > .portal-sidebar-head > [data-slot="portal-sidebar-head-actions"] {
        padding-inline-start: calc(var(--portal-baseline-header-control-height) + .25rem);
      }
      .portal-sidebar-content [data-slot="agent-section"] > .portal-section-header > .portal-section-action:has(> :is([data-pixel-icon="message-plus"], .tabler-icon-message-2-plus)) {
        position: absolute;
        position-anchor: --chats-header-actions;
        inset-inline-start: anchor(start);
        inset-block-start: anchor(center);
        z-index: 1;
        translate: 0 -50%;
        inline-size: var(--portal-baseline-header-control-height);
        block-size: var(--portal-baseline-header-control-height);
        -webkit-app-region: no-drag;
        background-color: var(--portal-sidebar-action);
        color: var(--ui-text-secondary);
        > svg {
          inline-size: 1rem;
          block-size: 1rem;
        }
        &:hover {
          background-color: var(--portal-sidebar-hover);
          color: var(--ui-text-primary);
        }
      }
    }
    .portal-sidebar .portal-sidebar-sections {
      margin-inline: calc(-1 * var(--portal-sidebar-gutter));
    }
    .portal-sidebar .portal-sidebar-sections > :not([data-slot="agent-section"]) {
      margin-inline: var(--portal-sidebar-gutter);
    }
    .portal-sidebar .portal-hidden-agents {
      border-block-start-color: transparent;
      background: linear-gradient(var(--ui-stroke-tertiary), var(--ui-stroke-tertiary))
        center top / calc(100% - 2 * var(--portal-sidebar-gutter)) 1px no-repeat border-box;
    }
    .portal-sidebar .portal-hidden-heading,
    .portal-sidebar .portal-hidden-row {
      padding-inline: var(--portal-sidebar-avatar-inset);
    }
    .portal-sidebar .portal-hidden-heading {
      background: transparent;
      position: relative;
      text-align: start;
    }
    .portal-sidebar .portal-hidden-heading > .truncate {
      text-align: start;
    }
    .portal-sidebar :is(.portal-hidden-heading, .portal-hidden-row) > .portal-hidden-dot {
      position: absolute;
      /* Center the native .3125rem dot in the device status column. */
      inset-inline-start: calc(var(--portal-sidebar-avatar-inset) - var(--portal-sidebar-leading-icon-offset) - .15625rem);
    }
    .portal-sidebar .portal-hidden-row[data-attention="unread"] .portal-agent-subtitle {
      display: none;
    }
    .portal-sidebar .portal-hidden-row[data-attention] > .portal-hidden-show {
      inset-inline-end: var(--portal-sidebar-avatar-inset);
    }
    .portal-sidebar [data-slot="agent-section"] .portal-section-scroll,
    .portal-sidebar [data-slot="gateway-group"],
    .portal-sidebar [data-slot="gateway-group"] > [data-slot="gateway-heading"] {
      margin-inline: 0;
      padding-inline: 0;
      border-radius: 0;
    }
    .portal-sidebar [data-slot="gateway-group"] {
      background: transparent;
    }
    .portal-sidebar [data-slot="gateway-heading"] {
      --portal-machine-name-gap: calc(var(--portal-sidebar-leading-icon-offset) - var(--portal-device-dot) / 2);
    }
    .portal-sidebar [data-slot="gateway-heading"] > .portal-machine-row {
      column-gap: var(--portal-machine-name-gap);
      padding-inline-start: calc(var(--portal-sidebar-avatar-inset) - var(--portal-device-dot) - var(--portal-machine-name-gap));
    }
    /* Keep the native status dot first, followed by an optional icon. */
    .portal-sidebar .portal-machine-row::before {
      order: -2;
    }
    .portal-sidebar .portal-machine-row::after {
      order: -1;
      background: var(--ui-text-secondary);
      mask: var(--portal-machine-icon) center / contain no-repeat;
      inline-size: 1rem;
      block-size: 1rem;
      flex-shrink: 0;
    }
    .portal-sidebar [data-slot="gateway-heading"] > .portal-machine-status {
      margin-inline-end: var(--portal-sidebar-trailing-action-inset);
    }
    .portal-sidebar [data-slot="gateway-group"][data-open="true"] > [data-slot="gateway-heading"] {
      position: relative;
      border-radius: 0;
      background: var(--portal-machine-head-state);
    }
    .portal-sidebar .portal-machine-agents {
      padding-inline: var(--portal-sidebar-gutter);
    }
    .portal-sidebar .portal-agent-section > .portal-section-header {
      padding-block-start: var(--portal-sidebar-label-top);
      padding-inline-start: var(--portal-sidebar-agent-pad-start);
    }
    .portal-sidebar .portal-agent-section > .portal-section-header > .portal-section-title:not(:hover, :focus-visible),
    .portal-sidebar .portal-hidden-heading:not(:hover, :focus-visible),
    .portal-sidebar .portal-machine-row:not(:hover, :focus-visible) .portal-machine-name {
      color: color-mix(in srgb, var(--portal-sidebar-label), var(--portal-sidebar-background) 50%);
    }
    .portal-sidebar .portal-agent-section > .portal-section-header > .portal-section-title,
    .portal-sidebar .portal-hidden-heading,
    .portal-sidebar .portal-machine-name {
      text-transform: uppercase;
    }
    .portal-sidebar .portal-agent-section > .portal-section-header .portal-section-label,
    .portal-sidebar .portal-hidden-heading > .truncate,
    .portal-sidebar .portal-machine-name {
      font-family: var(--portal-sidebar-label-font);
      font-size: calc(var(--portal-sidebar-label-size) * .7);
      font-weight: var(--portal-weight-regular);
      line-height: var(--portal-sidebar-label-line);
    }
    .portal-sidebar [data-slot="agent-heading"] {
      --portal-sidebar-agent-texture-opacity: 0;
      --portal-agent-card-ground: var(--portal-agent-card-hover);
      --portal-sidebar-agent-rule: transparent;
      --portal-sidebar-agent-rule-open: transparent;
      --portal-sidebar-agent-shadow: none;
    }
    .portal-sidebar [data-slot="agent-heading"] > .portal-agent-outline {
      display: none;
    }
    .portal-sidebar .portal-machine-agents [data-slot="agent-heading"] {
      --portal-sidebar-agent-pad-end: calc(var(--portal-sidebar-trailing-icon-center) - var(--portal-sidebar-gutter) - var(--portal-target-min) / 2 + .5rem);
    }
    .portal-sidebar .portal-session-row[aria-current="page"] {
      --portal-sidebar-row-selected-shadow: none;
    }
    .portal-sidebar .portal-agent-sessions {
      --portal-agent-name-inset: calc(var(--portal-sidebar-agent-pad-start) + var(--portal-sidebar-agent-avatar) + var(--portal-sidebar-agent-gap));
    }
    .portal-sidebar .portal-agent-sessions .portal-session-title {
      font-size: 90%;
    }
    /* Timestamps wrap the same slot in a time element. */
    .portal-sidebar .portal-session-meta > .portal-type-slot {
      font-size: 80%;
    }
    .portal-sidebar .portal-agent-sessions .portal-branch-list {
      /* Start the branch arrow under the parent title. */
      padding-inline-start: calc(var(--portal-agent-name-inset) - var(--portal-sidebar-branch-pad));
    }
    .portal-sidebar .portal-agent-sessions .portal-session-item:not([data-branch-row]) > .portal-session-row {
      /* Match the margin to the whole-pixel border at fractional font sizes. */
      --portal-thread-row-bleed: round(down, min(.75rem, var(--portal-sidebar-gutter)), 1px);
      inline-size: calc(100% + 2 * var(--portal-thread-row-bleed));
      margin-inline: calc(-1 * var(--portal-thread-row-bleed));
      border-inline: var(--portal-thread-row-bleed) solid transparent;
      padding-inline-start: var(--portal-agent-name-inset);
      &::before,
      &::after {
        inset-inline: calc(-1 * var(--portal-thread-row-bleed));
      }
    }
    .portal-sidebar .portal-agent-sessions .portal-session-item:not([data-branch-row]) > .portal-session-row > [data-slot="session-status"] {
      position: absolute;
      inset-inline-start: calc(var(--portal-sidebar-agent-pad-start) + (var(--portal-sidebar-agent-avatar) - var(--portal-sidebar-dot)) / 2);
    }
    .portal-sidebar .portal-machine-agents .portal-session-item:not([data-branch-row]) > .portal-row-action {
      inset-inline-end: calc(var(--portal-sidebar-trailing-action-inset) - var(--portal-sidebar-gutter));
    }
    .portal-sidebar .portal-project-chats .portal-session-item:not([data-branch-row]) {
      margin-inline-start: -.75rem;
    }
    @media (width < 640px) {
      .portal-sidebar .portal-project-chats .portal-session-item:not([data-branch-row]) {
        margin-inline-start: calc(-1 * var(--portal-space-tight));
      }
    }
    .portal-composer-edge,
    :root[data-shell="portal"] [data-portal-composer] [data-slot="portal-composer-placeholder"] {
      display: none;
    }

    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-brand,
    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-wing-glyph {
      display: none;
    }
    :root[data-shell="portal"] [data-slot="global-nav"] button[data-slot="global-nav-badge"] {
      display: flex;
      align-items: center;
      inline-size: auto;
      block-size: calc(2.5rem - .5rem * var(--nav-p));
      margin-inline: calc(.5rem - .5rem * var(--nav-p));
      padding-inline: calc(.625rem - .125rem * var(--nav-p));
      border-radius: var(--nav-row-radius);
      background-color: transparent;
      color: var(--portal-nav-ink);
    }
    :root[data-shell="portal"] [data-slot="global-nav"] button[data-slot="global-nav-badge"]:is(:hover, :active) {
      background-color: var(--portal-nav-fill-hover);
      color: var(--portal-nav-ink-active);
    }
    :root[data-shell="portal"] button[data-slot="global-nav-badge"]::before {
      /* Hermes' layout-sidebar-right Codicon, reflected for the left rail. */
      content: "\\ebf4" / "";
      font: var(--nav-glyph-size, 1rem)/1 codicon;
      transform: scaleX(-1);
    }
    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-header {
      align-items: stretch;
      flex-direction: column;
      gap: calc(.5rem - .375rem * var(--nav-p));
      block-size: auto;
      margin: 0;
      padding: 0;
    }
    :root[data-shell="portal"] [data-slot="global-nav-badge"]:not(button) {
      display: none;
    }
    /* Match a rail row while keeping Hermes' own localized button and click handler. */
    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-header button.portal-nav-search-btn {
      display: flex;
      align-items: center;
      align-self: stretch;
      inline-size: auto;
      block-size: calc(2.5rem - .5rem * var(--nav-p));
      margin-inline: calc(.5rem - .5rem * var(--nav-p));
      padding-inline: calc(.625rem - .125rem * var(--nav-p));
      gap: calc(1rem - .375rem * var(--nav-p));
      border-radius: var(--nav-row-radius);
      font-family: var(--portal-font-body);
      font-size: var(--portal-type-body-size);
      font-weight: var(--portal-weight-regular);
      line-height: 1.4286;
      text-align: start;
      opacity: 1;
      cursor: pointer;
      overflow: visible;
    }
    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-search-btn svg {
      inline-size: var(--nav-glyph-size);
      block-size: var(--nav-glyph-size);
      flex-shrink: 0;
    }
    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-search-btn::after {
      content: attr(aria-label);
      flex: 1;
      min-width: 0;
      white-space: nowrap;
      overflow: hidden;
      opacity: var(--nav-label-opacity);
      transform: translateX(var(--nav-label-x));
    }
    @media (prefers-reduced-motion: no-preference) {
      :root[data-shell="portal"]:not([data-renderer-animations-paused]) [data-slot="global-nav"]:not([data-dragging="true"]) .portal-nav-search-btn::after {
        transition: opacity var(--portal-motion-fast) var(--portal-ease), transform var(--portal-motion-base) var(--portal-ease);
      }
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-expanded="true"] .portal-nav-search-btn::after {
      text-overflow: ellipsis;
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) .portal-nav-search-btn {
      justify-content: center;
      gap: 0;
    }
    :root[data-shell="portal"] [data-slot="global-nav"][data-collapsed="true"]:not([data-dragging="true"]) .portal-nav-search-btn::after {
      content: none;
    }
    :root[data-shell="portal"] [data-slot="global-nav"] .portal-nav-search-btn:focus-visible {
      outline: var(--portal-focus-ring-width) solid var(--portal-focus-ring-color);
      outline-offset: var(--portal-focus-ring-offset);
    }
  `
}

function machineCSS(connections) {
  const labels = new Map()
  for (const { label, kind } of connections) {
    const name = label?.trim()
    if (!name || !Object.hasOwn(MACHINE_GLYPHS, kind)) continue
    // The heading exposes only the label. Omit icons for ambiguous names.
    labels.set(name, !labels.has(name) || labels.get(name) === kind ? kind : undefined)
  }

  const rules = []
  for (const [kind, paths] of Object.entries(MACHINE_GLYPHS)) {
    const selectors = []
    for (const [name, type] of labels) {
      if (type !== kind) continue
      const escaped = CSS.escape(name)
      selectors.push(`.portal-sidebar [data-slot="gateway-heading"][aria-label="${escaped}"] > .portal-machine-row::after`)
    }
    if (!selectors.length) continue
    const shapes = paths.map(d => `<path d="${d}"/>`).join('')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${shapes}</svg>`
    rules.push(`${selectors.join(',\n')} {
      content: "";
      --portal-machine-icon: url("data:image/svg+xml,${encodeURIComponent(svg)}");
    }`)
  }
  return rules.join('\n')
}

export default {
  id: 'portal-refined',
  name: 'Portal Refined',
  register(ctx) {
    let disposed = false

    async function loadMachineIcons() {
      let connections
      try {
        connections = await host.connections()
      } catch {
        // A Desktop host without a connection registry still gets the base theme.
        return
      }
      if (disposed) return
      const icons = machineCSS(connections)
      if (icons) {
        const customCSS = `${theme.customCSS}\n${icons}`
        ctx.register({ id: 'theme', area: THEMES_AREA, data: { ...theme, customCSS } })
      }
    }

    ctx.register({ id: 'theme', area: THEMES_AREA, data: theme })
    ctx.onDispose(() => { disposed = true })
    void loadMachineIcons()
  }
}
