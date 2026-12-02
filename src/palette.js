/**
 * Nier theme palette.
 *
 * Colours extracted from Granblue Fantasy Nier (dark element, death motif):
 * near-black ground + blood-red accent + antique gold highlights.
 *
 * Token names mirror the official `--dsw-alias-*` contract, so this file
 * ports the contract itself rather than overriding components one by one.
 * That is why it survives app updates: alias tokens are stable, hashed
 * CSS-module class names are not.
 */
export const PALETTES = Object.freeze({
  light: Object.freeze({
    base: '#F5F0F2', surface: '#FFFFFF', raised: '#EDE4E8', elevated: '#E4D8DE', sidebar: '#F0E8EC',
    text: '#2A1F24', secondary: '#5A4A52', tertiary: '#7A6A72', muted: '#6E5E66',
    accent: '#A8323E', accentHover: '#8E2732', accentSoft: '#F3DCE0', onAccent: '#FFFFFF',
    border: 'rgba(42,31,36,.11)', hover: '#EDE2E8', code: 'rgba(238,226,232,.74)',
    pink: '#D98BA8', gold: '#C9A96A', lilac: '#B8A8D8',
  }),
  dark: Object.freeze({
    base: '#0F0A0D', surface: '#1A1218', raised: '#241820', elevated: '#2E1E28', sidebar: '#120C10',
    text: '#F2E6EA', secondary: '#C9B4BC', tertiary: '#9C8890', muted: '#8E7A82',
    accent: '#C0392B', accentHover: '#D14B5C', accentSoft: '#3A1A20', onAccent: '#FFF5F6',
    border: 'rgba(255,255,255,.10)', hover: '#2A1A22', code: 'rgba(20,10,14,.70)',
    pink: '#D98BA8', gold: '#C9A96A', lilac: '#B8A8D8',
  }),
});

/**
 * Fold one palette into the alias-token dictionary.
 * @param p - a palette record.
 * @returns frozen token-name → value map.
 */
function tokens(p) {
  const t = {};
  const assign = (value, ...names) => names.forEach((name) => { t['--dsw-alias-' + name] = value; });

  assign(p.base, 'bg-base');
  assign(p.surface, 'bg-layer-1', 'button-floating-fill');
  assign(p.raised, 'bg-layer-2', 'bg-document-preview', 'button-elevated-fill', 'button-info-fill', 'markdown-code-block-banner');
  assign(p.elevated, 'bg-layer-3', 'bg-overlay');
  assign(p.sidebar, 'bg-module-platform');

  assign(p.text, 'label-primary', 'label-primary-bluish', 'label-document-preview', 'menu-icon');
  assign(p.secondary, 'label-secondary', 'label-caption');
  assign(p.tertiary, 'label-tertiary');
  assign(p.muted, 'label-dimmed', 'label-primary-dimmed', 'markdown-placeholder');

  assign(p.accent, 'brand-primary', 'brand-primary-invert', 'brand-primary-new-colorprimary-new-color',
    'brand-text', 'button-primary-fill', 'button-contrast-fill', 'link', 'state-business-primary');
  assign(p.accentHover, 'button-primary-hover');
  assign(p.onAccent, 'label-primary-inverted', 'label-primary-foreground');

  assign(p.border, 'border-l1', 'border-l2', 'border-l2-darkmode-thin', 'border-l3', 'border-l4', 'button-ghost-active-border');
  assign(p.hover, 'interactive-bg-hover', 'interactive-bg-hover-solid', 'button-floating-hover',
    'button-info-hover', 'button-tool-bar-hover', 'button-ghost-active-hover');
  assign(p.accentSoft, 'interactive-bg-active', 'interactive-bg-hover-accent', 'bg-multi-select',
    'button-ghost-active-fill', 'button-primary-dimmed', 'markdown-citation', 'markdown-tag',
    'markdown-code-segment-selected');

  // Code surfaces carry their own translucent fill: in wallpaper mode they must
  // read as a recessed layer, not as an opaque patch punched into the artwork.
  assign(p.code, 'markdown-code-block', 'markdown-inline-code', 'markdown-code-segment-unselected');
  assign(p.raised, 'bg-skeleton', 'button-tool-bar-fill');

  assign(p.border, 'scrollbar-bg-l1', 'scrollbar-bg-l2');
  assign(p.tertiary, 'scrollbar-hover-l1', 'scrollbar-hover-l2');

  // Private names the stylesheet reads. Error / warning / success / diff tokens
  // keep the platform's meanings on purpose and are never remapped here.
  t['--nier-pink'] = p.pink;
  t['--nier-gold'] = p.gold;
  t['--nier-lilac'] = p.lilac;
  t['--nier-on-accent'] = p.onAccent;

  t['--dsw-specific-sidebar-fill'] = p.sidebar;
  t['--dsw-specific-input-major'] = p.surface;
  t['--dsw-specific-bubble'] = p.raised;
  t['--dsw-specific-menu'] = p.elevated;
  // Menus stay opaque; a translucent menu would let chat text bleed through.
  t['--dsw-menu-backdrop-filter'] = 'none';

  /*
   * 0.2.2 新增的结构色 / 图表色 / JSON 语法色。
   * state-*、code-diff-*、file-diff-*、label-error 保持平台语义，不在这里映射。
   */
  assign(p.surface, 'card-fill', 'settings-card-fill', 'bg-l1', 'onboarding-card-fill');
  assign(p.raised, 'card-tile-fill', 'bg-l2', 'fill-l1', 'menu-group-header-fill', 'onboarding-secondary-fill');
  assign(p.elevated, 'bg-elevated', 'bg-layer-4', 'hovercard-bg');
  assign(p.hover, 'card-fill-hover', 'json-tree-hover');
  assign(p.border, 'settings-card-stroke', 'separator-primary', 'fill-l2', 'onboarding-checkbox-border');
  assign(p.text, 'hovercard-label-primary', 'switch-thumb', 'border-inverted');
  assign(p.secondary, 'hovercard-label-secondary', 'chart-system', 'json-tree-icon');
  assign(p.tertiary, 'hovercard-label-tertiary', 'label-quaternary', 'json-tree-punctuation');
  assign(p.accent, 'border-selected', 'onboarding-accent', 'toast-action', 'chart-messages',
    'json-tree-keyword', 'hovercard-state-done');
  assign(p.onAccent, 'label-on-color', 'border-inverted2');
  assign(p.gold, 'chart-tools', 'json-tree-number');
  assign(p.pink, 'json-tree-property');
  assign(p.lilac, 'json-tree-string');
  assign(p.accentSoft, 'bg-document-selection', 'state-business-tertiary');

  t['--dsw-alias-bg-mask-1'] = 'rgba(0,0,0,.30)';
  t['--dsw-alias-bg-mask-2'] = 'rgba(0,0,0,.45)';
  t['--dsw-alias-bg-mask-3'] = 'rgba(0,0,0,.60)';
  t['--dsw-alias-bg-mask-drop'] = 'rgba(0,0,0,.55)';
  t['--dsw-alias-bg-mask-photo'] = 'rgba(0,0,0,.65)';
  t['--dsw-alias-fill-tsp-secondary'] = 'rgba(255,255,255,.06)';
  t['--dsw-alias-button-tool-bar-fill-invisible'] = 'transparent';
  t['--dsw-alias-interactive-bg-hover-danger'] = 'rgba(192,57,43,.18)';

  return Object.freeze(t);
}

export const TOKENS = Object.freeze({ light: tokens(PALETTES.light), dark: tokens(PALETTES.dark) });

/** 本主题覆盖的完整 token 名，供 audit 脚本比对宿主新增 token。 */
export const TOKEN_NAMES = Object.freeze(Object.keys(TOKENS.dark));

/** `{ token: { light, dark } }` — the shape ThemeRuntime.overrideTokens expects. */
export const OVERRIDES = Object.freeze(Object.fromEntries(
  Object.keys(TOKENS.light).map((name) => [name, Object.freeze({ light: TOKENS.light[name], dark: TOKENS.dark[name] })]),
));

/**
 * Wallpaper mode. The page canvas turns transparent so the artwork shows
 * through; content cards keep their fills so text never sits on bare artwork.
 */
export const ART_OVERRIDES = Object.freeze({
  ...OVERRIDES,
  '--dsw-alias-bg-base': Object.freeze({ light: 'transparent', dark: 'transparent' }),
  '--dsw-specific-sidebar-fill': Object.freeze({ light: 'transparent', dark: 'transparent' }),
  '--dsw-specific-bubble': Object.freeze({ light: 'transparent', dark: 'transparent' }),
});
