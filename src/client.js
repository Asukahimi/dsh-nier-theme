import { PALETTES, OVERRIDES, ART_OVERRIDES } from './palette.js';
import { createController, STORAGE_KEY, SOURCE_ID } from './controller.js';
import { artCss } from './art.js';

/** 需要的宿主服务：配色 / 插槽 / 语言包。 */
export const inject = ['theme', 'slots', 'locale', 'sessions', 'uiSession'];

/** 根属性：每一层一个开关，CSS 全靠它们切。 */
const ART_ATTR = 'data-nier-art';
const STICKERS_ATTR = 'data-nier-stickers';
const THINKING_ATTR = 'data-nier-thinking';

/** 服务晚于 apply() 就绪时的重试间隔。 */
const SERVICE_RETRY_MS = 120;

/**
 * 设置卡片上那排色块要展示哪几个槽位。
 *
 * 这里只列**槽位名**，颜色在渲染时从 `PALETTES[当前明暗]` 取 —— 换配色、
 * 或做第二个角色时改 `palette.js` 就行，色块会自动跟上，不用再动这个文件。
 */
const SWATCH_KEYS = ['base', 'accent', 'text', 'pink'];

export const dictionaries = {
  zh: {
    title: '尼娅主题',
    description: '近黑夜色打底、血红与古金点缀。壁纸与表情取自《碧蓝幻想》尼娅官方美术，仅供本机自用。',
    palette: '主题配色',
    default: '默认配色',
    light: '白玫浅色',
    dark: '终突夜色',
    system: '跟随系统',
    wallpaper: '全窗口壁纸',
    stickers: '日常按钮表情',
    sound: '完成提示音',
    artNote: '表情挂在新会话、主页欢迎区、添加文件入口和评价按钮上；功能文字与事件保持原样。',
    activeDefault: '已恢复默认配色',
    activeLight: '当前为浅色',
    activeDark: '当前为深色',
    activeSystem: '跟随系统',
    saved: '选择已保存',
    unavailable: '当前选择仅在本次打开期间生效，无法保存到本机。',
    newer: '已有较新版本的设置，本版不会覆盖；当前切换仅临时生效。',
    invalid: '保存的设置无法识别，已恢复默认；重新选择即可保存。',
    s0: '新会话',
    s1: '主页欢迎区',
    s2: '添加文件 / 发送',
    s3: '负面评价',
    s4: '备用（未挂载）',
    swBase: '底色',
    swAccent: '主色',
    swText: '文字',
    swPink: '点缀',
  },
  en: {
    title: 'Nier theme',
    description: 'Near-black ground with blood-red and antique-gold accents. Artwork from Granblue Fantasy official material, for local use only.',
    palette: 'Palette',
    default: 'Default colors',
    light: 'White rose light',
    dark: 'Final dark',
    system: 'Follow system',
    wallpaper: 'Full-window wallpaper',
    stickers: 'Chibi button stickers',
    sound: 'Completion sound',
    artNote: 'Stickers sit on New session, the hero area, the attach button and the feedback button. Labels and events are untouched.',
    activeDefault: 'Default colors restored',
    activeLight: 'Light appearance',
    activeDark: 'Dark appearance',
    activeSystem: 'Following the system',
    saved: 'Selection saved',
    unavailable: 'This selection lasts for this window only. Local saving is unavailable.',
    newer: 'Newer settings were found and will be preserved. Changes are temporary.',
    invalid: 'Saved settings were not recognized. Choose an appearance to save again.',
    s0: 'New session',
    s1: 'Hero area',
    s2: 'Attach / Send',
    s3: 'Bad response',
    s4: 'Unused',
    swBase: 'Ground',
    swAccent: 'Accent',
    swText: 'Text',
    swPink: 'Highlight',
  },
  ja: {
    title: 'ニーアテーマ',
    description: '漆黒に近い夜色を基調に、血赤と古金をあしらう。壁紙と表情は『グランブルーファンタジー』ニーア公式美術より、本機専用。',
    palette: '配色',
    default: '既定の配色',
    light: '白薔薇ライト',
    dark: '終末の夜色',
    system: 'システムに従う',
    wallpaper: '全ウィンドウ壁紙',
    stickers: 'ボタン表情',
    sound: '完了サウンド',
    artNote: '表情は新規セッション、ホーム、ファイル追加、評価ボタンに表示。文言と動作は変更しません。',
    activeDefault: '既定の配色に戻しました',
    activeLight: 'ライト表示',
    activeDark: 'ダーク表示',
    activeSystem: 'システムに従っています',
    saved: '保存しました',
    unavailable: 'この選択は今回の起動中のみ有効です。保存できません。',
    newer: '新しい設定が見つかりました。上書きしません。変更は一時的です。',
    invalid: '保存された設定を読み取れませんでした。選び直すと保存されます。',
    s0: '新規セッション',
    s1: 'ホーム',
    s2: 'ファイル追加 / 送信',
    s3: '低評価',
    s4: '未使用',
    swBase: '下地',
    swAccent: 'メイン',
    swText: '文字',
    swPink: '差し色',
  },
  de: {
    title: 'Nier-Theme',
    description: 'Fast schwarzer Grund, blutrote und altgoldene Akzente. Hintergrund und Sticker aus offizieller Granblue-Fantasy-Kunst, nur lokal.',
    palette: 'Farbpalette',
    default: 'Standardfarben',
    light: 'Weiße Rose hell',
    dark: 'Finale Nacht',
    system: 'System folgen',
    wallpaper: 'Volles Fenster-Hintergrundbild',
    stickers: 'Button-Sticker',
    sound: 'Abschlusston',
    artNote: 'Sticker erscheinen an Neuer Sitzung, Startbereich, Datei-Anhängen und Bewertungsbuttons. Texte und Aktionen bleiben unverändert.',
    activeDefault: 'Standardfarben wiederhergestellt',
    activeLight: 'Helle Darstellung',
    activeDark: 'Dunkle Darstellung',
    activeSystem: 'System wird gefolgt',
    saved: 'Auswahl gespeichert',
    unavailable: 'Diese Auswahl gilt nur für dieses Fenster. Lokales Speichern ist nicht verfügbar.',
    newer: 'Neuere Einstellungen gefunden und bleiben erhalten. Änderungen sind vorübergehend.',
    invalid: 'Gespeicherte Einstellungen nicht erkannt. Erneut wählen, um zu speichern.',
    s0: 'Neue Sitzung',
    s1: 'Startbereich',
    s2: 'Anhängen / Senden',
    s3: 'Negative Bewertung',
    s4: 'Ungenutzt',
    swBase: 'Grund',
    swAccent: 'Akzent',
    swText: 'Text',
    swPink: 'Highlight',
  },
  es: {
    title: 'Tema Nier',
    description: 'Fondo casi negro con acentos rojo sangre y oro antiguo. Fondo y stickers del arte oficial de Granblue Fantasy, solo uso local.',
    palette: 'Paleta',
    default: 'Colores predeterminados',
    light: 'Rosa blanca claro',
    dark: 'Noche final',
    system: 'Seguir el sistema',
    wallpaper: 'Fondo de ventana completa',
    stickers: 'Stickers de botones',
    sound: 'Sonido al terminar',
    artNote: 'Los stickers aparecen en Nueva sesión, la bienvenida, adjuntar archivos y los botones de valoración. Textos y acciones no cambian.',
    activeDefault: 'Colores predeterminados restaurados',
    activeLight: 'Apariencia clara',
    activeDark: 'Apariencia oscura',
    activeSystem: 'Siguiendo el sistema',
    saved: 'Selección guardada',
    unavailable: 'Esta selección solo dura esta ventana. No se puede guardar localmente.',
    newer: 'Se encontraron ajustes más nuevos y se conservarán. Los cambios son temporales.',
    invalid: 'No se reconocieron los ajustes guardados. Elige de nuevo para guardar.',
    s0: 'Nueva sesión',
    s1: 'Zona de bienvenida',
    s2: 'Adjuntar / Enviar',
    s3: 'Valoración negativa',
    s4: 'Sin usar',
    swBase: 'Fondo',
    swAccent: 'Acento',
    swText: 'Texto',
    swPink: 'Toque',
  },
  fr: {
    title: 'Thème Nier',
    description: 'Fond presque noir, accents rouge sang et or antique. Fond et stickers issus de l’art officiel de Granblue Fantasy, usage local uniquement.',
    palette: 'Palette',
    default: 'Couleurs par défaut',
    light: 'Rose blanche clair',
    dark: 'Nuit finale',
    system: 'Suivre le système',
    wallpaper: 'Fond de fenêtre complet',
    stickers: 'Stickers de boutons',
    sound: 'Son de fin',
    artNote: 'Les stickers apparaissent sur Nouvelle session, l’accueil, l’ajout de fichiers et les boutons d’évaluation. Textes et actions inchangés.',
    activeDefault: 'Couleurs par défaut restaurées',
    activeLight: 'Apparence claire',
    activeDark: 'Apparence sombre',
    activeSystem: 'Suit le système',
    saved: 'Sélection enregistrée',
    unavailable: 'Cette sélection ne dure que pour cette fenêtre. L’enregistrement local est indisponible.',
    newer: 'Des réglages plus récents ont été trouvés et seront conservés. Les changements sont temporaires.',
    invalid: 'Réglages enregistrés non reconnus. Choisissez à nouveau pour enregistrer.',
    s0: 'Nouvelle session',
    s1: 'Zone d’accueil',
    s2: 'Joindre / Envoyer',
    s3: 'Avis négatif',
    s4: 'Inutilisé',
    swBase: 'Fond',
    swAccent: 'Accent',
    swText: 'Texte',
    swPink: 'Touche',
  },
  pt: {
    title: 'Tema Nier',
    description: 'Fundo quase preto com acentos vermelho-sangue e ouro antigo. Fundo e stickers da arte oficial de Granblue Fantasy, uso local.',
    palette: 'Paleta',
    default: 'Cores padrão',
    light: 'Rosa branca claro',
    dark: 'Noite final',
    system: 'Seguir o sistema',
    wallpaper: 'Papel de parede da janela',
    stickers: 'Stickers dos botões',
    sound: 'Som de conclusão',
    artNote: 'Os stickers aparecem em Nova sessão, boas-vindas, anexar arquivos e botões de avaliação. Textos e ações não mudam.',
    activeDefault: 'Cores padrão restauradas',
    activeLight: 'Aparência clara',
    activeDark: 'Aparência escura',
    activeSystem: 'Seguindo o sistema',
    saved: 'Seleção salva',
    unavailable: 'Esta seleção vale só nesta janela. Não é possível salvar localmente.',
    newer: 'Configurações mais novas foram encontradas e serão mantidas. As mudanças são temporárias.',
    invalid: 'Configurações salvas não reconhecidas. Escolha novamente para salvar.',
    s0: 'Nova sessão',
    s1: 'Área de boas-vindas',
    s2: 'Anexar / Enviar',
    s3: 'Avaliação negativa',
    s4: 'Sem uso',
    swBase: 'Fundo',
    swAccent: 'Destaque',
    swText: 'Texto',
    swPink: 'Toque',
  },
  ru: {
    title: 'Тема Nier',
    description: 'Почти чёрный фон, кроваво-красные и антично-золотые акценты. Фон и стикеры из официального арта Granblue Fantasy, только для локального использования.',
    palette: 'Палитра',
    default: 'Цвета по умолчанию',
    light: 'Светлая «Белая роза»',
    dark: 'Тёмная «Финал»',
    system: 'Как в системе',
    wallpaper: 'Обои на всё окно',
    stickers: 'Стикеры на кнопках',
    sound: 'Звук завершения',
    artNote: 'Стикеры появляются на кнопках новой сессии, приветствия, вложения файлов и оценки. Тексты и действия не меняются.',
    activeDefault: 'Цвета по умолчанию восстановлены',
    activeLight: 'Светлая тема',
    activeDark: 'Тёмная тема',
    activeSystem: 'Следует системе',
    saved: 'Выбор сохранён',
    unavailable: 'Выбор действует только в этом окне. Локальное сохранение недоступно.',
    newer: 'Найдены более новые настройки, они сохранены. Изменения временные.',
    invalid: 'Сохранённые настройки не распознаны. Выберите снова, чтобы сохранить.',
    s0: 'Новая сессия',
    s1: 'Зона приветствия',
    s2: 'Вложить / Отправить',
    s3: 'Негативная оценка',
    s4: 'Не используется',
    swBase: 'Основа',
    swAccent: 'Акцент',
    swText: 'Текст',
    swPink: 'Акцент 2',
  },
};

/** data URI → blob URL。大图不能塞进 CSS 自定义属性，必须走 blob。 */
function toBlobUrl(dataUri) {
  const bytes = Uint8Array.from(atob(dataUri.split(',')[1]), (ch) => ch.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: 'image/webp' }));
}

/** 音频 data URI → blob URL（完成提示音）。 */
function toAudioUrl(dataUri) {
  const bytes = Uint8Array.from(atob(dataUri.split(',')[1]), (ch) => ch.charCodeAt(0));
  return URL.createObjectURL(new Blob([bytes], { type: 'audio/wav' }));
}

/**
 * 设置页「通用」分区里那张卡片。
 * React 由宿主模块表提供（build 时 `require('react')`），不额外打包一份。
 */
export function makeCard(React, assets) {
  const h = React.createElement;
  return function NierCard({ controller, t }) {
    const state = React.useSyncExternalStore(controller.subscribe, controller.getSnapshot, controller.getSnapshot);
    const sticker = (i) => h('span', {
      key: 's' + i,
      className: 'nier-sticker',
      'aria-hidden': true,
      style: { backgroundImage: 'url("' + assets.individual[i] + '")' },
    });
    const modeSticker = { default: 3, light: 1, dark: 1, system: 1 };
    const activeKey = state.enabled
      ? 'active' + state.mode.charAt(0).toUpperCase() + state.mode.slice(1)
      : 'activeDefault';
    // 色块取当前明暗那一套。宿主切明暗会走 theme/change → 快照更新 → 这里重渲染。
    const scheme = (typeof document !== 'undefined' && document.body &&
      document.body.hasAttribute('data-ds-dark-theme')) ? 'dark' : 'light';
    const colors = PALETTES[scheme];

    return h('section', { className: 'nier-theme-card', 'aria-label': t('title') },
      state.enabled && state.wallpaper
        ? h('div', { className: 'nier-wallpaper-preview', 'aria-hidden': true },
            h('img', { src: assets.wallpaper, alt: '', decoding: 'async' }))
        : null,
      h('div', { className: 'nier-theme-heading' },
        state.enabled && state.stickers
          ? sticker(1)
          : h('span', { className: 'nier-theme-mark', 'aria-hidden': true }, '✦'),
        h('h3', null, t('title'))),
      h('p', { className: 'nier-theme-description' }, t('description')),
      h('div', { className: 'nier-theme-options', role: 'group', 'aria-label': t('palette') },
        ['default', 'light', 'dark', 'system'].map((m) => h('button', {
          key: m,
          type: 'button',
          'aria-pressed': state.mode === m,
          onClick: () => controller.choose(m),
        }, state.enabled && state.stickers ? sticker(modeSticker[m]) : null, t(m)))),
      h('div', { className: 'nier-theme-swatches', 'aria-label': t('palette') },
        SWATCH_KEYS.map((key) => h('span', {
          key,
          className: 'nier-theme-swatch',
          style: { background: colors[key] },
          title: t('sw' + key),
          'aria-label': t('sw' + key),
          role: 'img',
        }))),
      h('div', { className: 'nier-decoration-options' },
        ['wallpaper', 'stickers', 'sound'].map((name) => h('label', { key: name },
          h('input', {
            type: 'checkbox',
            checked: state[name],
            disabled: !state.enabled,
            onChange: (event) => {
              controller.setDecoration(name, event.target.checked);
              // 勾上完成提示音就当场放一次，不用等下一次对话结束
              if (name === 'sound' && event.target.checked) {
                try {
                  const preview = new Audio(assets.complete);
                  const playing = preview.play();
                  if (playing && typeof playing.catch === 'function') playing.catch(() => {});
                } catch (e) { /* 自动播放被拒，静默 */ }
              }
            },
          }),
          t(name)))),
      h('p', { className: 'nier-theme-description' }, t('artNote')),
      state.enabled && state.stickers
        ? h('div', { className: 'nier-sticker-gallery', 'aria-label': t('stickers') },
            // 按实际打包进来的张数渲染：第 5 张是可选的，没有就不画
            Array.from({ length: assets.individual.length }, (_, i) => i).map((i) =>
              h('div', { key: i, title: t('s' + i) },
                sticker(i), h('span', null, t('s' + i)))))
        : null,
      h('p', { className: 'nier-theme-status', role: 'status', 'aria-live': 'polite' },
        t(activeKey), ' · ', t(state.storageState)),
    );
  };
}

/**
 * 浏览器半边。七个 effect，全部随插件 fiber 一起销毁。
 *
 * 分层：controller（状态 + 持久化）→ 根属性 → 各自一段 CSS。
 * 配色走官方 token 接口；壁纸 / 表情 / 吉祥物走注入样式 + 属性开关。
 *
 * @param ctx - 客户端根 context。
 * @param React - 宿主模块表里的 React（设置卡片要用）。
 * @param css - 构建时内联的 theme.css（含 __WALLPAPER__ 占位符）。
 * @param assets - 构建时内联的图：wallpaper / mascot / individual[4]。
 */
export function applyClient(ctx, React, css, assets) {
  let controller;

  /*
   * 0) 启动问候：壁纸从中间向两侧帘幕拉开，NIER 字距拉开后上浮消失。
   * 只覆盖“UI 已渲染”这段；开窗白屏期主题还没加载，管不到。
   * pointer-events:none，不挡任何操作。
   */
  ctx.effect(() => {
    const url = toBlobUrl(assets.wallpaper);
    const overlay = document.createElement('div');
    overlay.id = 'nier-splash';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none;overflow:hidden';
    const half = 'position:absolute;top:0;bottom:0;width:50%;'
      + 'background-image:url(' + url + ');background-size:200% 100%;background-repeat:no-repeat;'
      + 'transition:transform .85s cubic-bezier(.65,0,.35,1);';
    overlay.innerHTML =
      '<div class="nier-splash-half nier-splash-left" style="' + half + 'left:0;background-position:left center"></div>'
      + '<div class="nier-splash-half nier-splash-right" style="' + half + 'right:0;background-position:right center"></div>'
      + '<div class="nier-splash-word">NIER</div>';
    document.body.appendChild(overlay);

    let hideTimer = setTimeout(() => {
      overlay.setAttribute('class', 'nier-splash-out');
      hideTimer = setTimeout(() => { overlay.remove(); }, 900);
    }, 700);

    return () => {
      clearTimeout(hideTimer);
      overlay.remove();
      URL.revokeObjectURL(url);
    };
  });

  // 1) 状态机：配色覆盖 + 三个开关 + localStorage
  ctx.effect(() => {
    let storage;
    try { storage = window.localStorage; } catch (e) { storage = undefined; }
    controller = createController(ctx.theme, storage, OVERRIDES, ART_OVERRIDES);
    return () => controller.dispose();
  });

  // 2) 宿主切了明暗 → 重发快照
  ctx.on('theme/change', () => controller.syncTheme());

  // 3) 别的窗口改了同一份记录
  ctx.effect(() => {
    const onStorage = (event) => {
      if (event && (event.key === STORAGE_KEY || event.key === null)) controller.syncStorage();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  });

  // 4) 静态样式 + 壁纸视差：鼠标位置写进 CSS 变量，body::before 消费
  ctx.effect(() => {
    const url = toBlobUrl(assets.wallpaper);
    const style = document.createElement('style');
    style.dataset.plugin = SOURCE_ID;
    style.textContent = css
      .replace(/__WALLPAPER__/g, url)
      .replace(/__BRAND_ICON__/g, assets.individual[1]);
    document.head.appendChild(style);

    const root = document.documentElement;
    let frame = 0;
    let parallaxX = 0;
    let parallaxY = 0;

    const reducedMotion = () => {
      try {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      } catch (e) { return false; }
    };

    const paintParallax = () => {
      frame = 0;
      if (!root.style) return;
      root.style.setProperty('--nier-parallax-x', parallaxX.toFixed(1) + 'px');
      root.style.setProperty('--nier-parallax-y', parallaxY.toFixed(1) + 'px');
    };

    // 卡片 3D 倾斜：鼠标在卡片内时按相对位置算 rotateX/rotateY，离开复位
    let tiltCard = null;
    const resetTilt = () => {
      if (tiltCard) {
        tiltCard.style.removeProperty('--nier-tilt-x');
        tiltCard.style.removeProperty('--nier-tilt-y');
        tiltCard = null;
      }
    };
    const updateTilt = (event) => {
      const target = event.target;
      const card = target && typeof target.closest === 'function'
        ? target.closest('.nier-theme-card') : null;
      if (card !== tiltCard) { resetTilt(); tiltCard = card; }
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const tiltX = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
      const tiltY = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
      card.style.setProperty('--nier-tilt-x', tiltX.toFixed(2) + 'deg');
      card.style.setProperty('--nier-tilt-y', tiltY.toFixed(2) + 'deg');
    };

    const onPointerMove = (event) => {
      if (reducedMotion()) return;
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      parallaxX = ((event.clientX / width) - 0.5) * -14;
      parallaxY = ((event.clientY / height) - 0.5) * -14;
      if (frame === 0) {
        try { frame = requestAnimationFrame(paintParallax); }
        catch (e) { paintParallax(); }
      }
      if (document.querySelector && document.querySelector('.nier-theme-card')) updateTilt(event);
    };

    try { window.addEventListener('mousemove', onPointerMove, { passive: true }); }
    catch (e) { /* 忽略 */ }

    /*
     * 点阵粒子：从壁纸采样 280 个色点，缓慢漂浮。
     * canvas 在 z-index:-1，和壁纸同层但更靠上；内容卡片不透明会盖住它，
     * 所以粒子只在侧栏空白和边距里出现，不干扰阅读。
     */
    let particleCanvas = null;
    let particleFrame = 0;
    let particleResize = null;
    let disposedParticles = false;
    const startParticles = () => {
      if (reducedMotion() || typeof Image === 'undefined') return;
      const image = new Image();
      image.onload = () => {
        if (disposedParticles) return;
        try {
          const sample = document.createElement('canvas');
          sample.width = 160;
          sample.height = 90;
          const sampleCtx = sample.getContext('2d');
          sampleCtx.drawImage(image, 0, 0, 160, 90);
          const data = sampleCtx.getImageData(0, 0, 160, 90).data;

          const canvas = document.createElement('canvas');
          canvas.id = 'nier-particles';
          canvas.style.cssText = 'position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.55';
          document.body.appendChild(canvas);
          particleCanvas = canvas;

          const resize = () => {
            canvas.width = Math.max(1, Math.round(window.innerWidth * 0.5));
            canvas.height = Math.max(1, Math.round(window.innerHeight * 0.5));
          };
          resize();
          try { window.addEventListener('resize', resize); } catch (e) { /* 忽略 */ }
          particleResize = resize;

          const paint = canvas.getContext('2d');
          const particles = Array.from({ length: 280 }, () => {
            const sx = Math.floor(Math.random() * 160);
            const sy = Math.floor(Math.random() * 90);
            const i = (sy * 160 + sx) * 4;
            return {
              x: Math.random(),
              y: Math.random(),
              r: Math.random() * 1.6 + 0.4,
              color: 'rgba(' + data[i] + ',' + data[i + 1] + ',' + data[i + 2] + ',',
              phase: Math.random() * Math.PI * 2,
              drift: 0.00002 + Math.random() * 0.00005,
            };
          });

          const draw = (time) => {
            if (disposedParticles) return;
            const w = canvas.width;
            const h = canvas.height;
            paint.clearRect(0, 0, w, h);
            for (const p of particles) {
              const y = (p.y + time * p.drift) % 1;
              const x = (p.x + Math.sin(time * 0.0002 + p.phase) * 0.004 + 1) % 1;
              paint.fillStyle = p.color + '0.5)';
              paint.beginPath();
              paint.arc(x * w, y * h, p.r, 0, Math.PI * 2);
              paint.fill();
            }
            particleFrame = requestAnimationFrame(draw);
          };
          particleFrame = requestAnimationFrame(draw);
        } catch (e) { /* 粒子失败不影响主题 */ }
      };
      image.src = url;
    };
    try { startParticles(); } catch (e) { /* 忽略 */ }

    return () => {
      try { window.removeEventListener('mousemove', onPointerMove); } catch (e) { /* 忽略 */ }
      disposedParticles = true;
      if (particleFrame !== 0) {
        try { cancelAnimationFrame(particleFrame); } catch (e) { /* 忽略 */ }
        particleFrame = 0;
      }
      if (particleResize !== null) {
        try { window.removeEventListener('resize', particleResize); } catch (e) { /* 忽略 */ }
        particleResize = null;
      }
      if (particleCanvas !== null) { particleCanvas.remove(); particleCanvas = null; }
      resetTilt();
      if (frame !== 0) {
        try { cancelAnimationFrame(frame); } catch (e) { /* 忽略 */ }
        frame = 0;
      }
      if (root.style) {
        root.style.removeProperty('--nier-parallax-x');
        root.style.removeProperty('--nier-parallax-y');
      }
      style.remove();
      URL.revokeObjectURL(url);
    };
  });

  // 5) 表情挂载样式：4 张独立贴纸各一个 blob URL
  ctx.effect(() => {
    const urls = assets.individual.map(toBlobUrl);
    const style = document.createElement('style');
    style.dataset.plugin = SOURCE_ID + '-art';
    style.textContent = artCss(urls);
    document.head.appendChild(style);
    return () => {
      style.remove();
      urls.forEach((u) => URL.revokeObjectURL(u));
    };
  });

  // 6) 状态 → 根属性。CSS 层只看属性、不看 JS，这里保持唯一写入口。
  ctx.effect(() => {
    const root = document.documentElement;
    const prevArt = root.getAttribute(ART_ATTR);
    const prevStickers = root.getAttribute(STICKERS_ATTR);
    const sync = () => {
      const s = controller.getSnapshot();
      if (s.enabled && s.wallpaper) root.setAttribute(ART_ATTR, '');
      else root.removeAttribute(ART_ATTR);
      if (s.enabled && s.stickers) root.setAttribute(STICKERS_ATTR, '');
      else root.removeAttribute(STICKERS_ATTR);
    };
    sync();
    const off = controller.subscribe(sync);
    return () => {
      off();
      if (prevArt === null) root.removeAttribute(ART_ATTR); else root.setAttribute(ART_ATTR, prevArt);
      if (prevStickers === null) root.removeAttribute(STICKERS_ATTR); else root.setAttribute(STICKERS_ATTR, prevStickers);
    };
  });

  /*
   * 7) 吉祥物层：当前会话在跑的时候她才出现，其余时间完全不在场。
   *
   * 三个决定，都有理由：
   * 1. 用真实 DOM 节点，不用第三个伪元素——`body::before`/`::after` 已被壁纸和暗角占满。
   * 2. **跟随 running 的当前值，不做边沿检测**：这层表达的是"现在在跑"，
   *    切进一个正在跑的会话就该显示。（dsh-task-toast 用边沿是因为它要"播报一次"。）
   * 3. 只看快照，**不订阅瀑布远程事件**：那条路在 DSH Desktop 上一个事件都收不到，
   *    而且订阅瀑布必须 `return next()`，写错会把 agent 卡在"永远等你授权"。
   */
  ctx.effect(() => {
    const url = toBlobUrl(assets.mascot);
    const completeUrl = toAudioUrl(assets.complete);
    let completeAudio = null;
    const playComplete = () => {
      try {
        const s = controller.getSnapshot();
        if (!s.enabled || !s.sound) return;
        completeAudio = completeAudio || new Audio(completeUrl);
        completeAudio.currentTime = 0;
        const playing = completeAudio.play();
        if (playing && typeof playing.catch === 'function') playing.catch(() => {});
      } catch (e) { /* 自动播放被拒或宿主不支持，静默 */ }
    };

    const node = document.createElement('div');
    node.id = 'nier-mascot';
    node.setAttribute('aria-hidden', 'true');
    node.style.backgroundImage = 'url("' + url + '")';
    document.body.appendChild(node);
    // 不再设 data-nier-mascot：那个属性当初是"这一层挂上了"的标记，
    // 但 CSS 里没人消费它（吉祥物靠 #nier-mascot 和 data-nier-thinking 就够），是死属性。

    /*
     * 位置锚定到输入框的加号按钮（composer 左下角那个「添加文件」）。
     * 找不到按钮时回落到 CSS 里的左下角，不影响功能。
     * 每秒比对一次 rect：侧栏折叠、窗口缩放、切会话都会让按钮挪位。
     */
    const MASCOT_SIZE = 120;
    const ADD_BUTTON = 'button[aria-label="添加文件或调用指令"], button[aria-label="Add files or run commands"]';
    const anchor = () => {
      let btn = null;
      try { btn = document.querySelector(ADD_BUTTON); } catch (e) { btn = null; }
      if (!btn) {
        node.style.left = '';
        node.style.top = '';
        node.style.bottom = '';
        return;
      }
      const r = btn.getBoundingClientRect();
      node.style.left = Math.round(r.left - MASCOT_SIZE - 10) + 'px';
      node.style.top = Math.round(r.bottom - MASCOT_SIZE + 6) + 'px';
      node.style.bottom = 'auto';
    };
    anchor();
    let anchorTimer = null;
    try { anchorTimer = setInterval(anchor, 1000); } catch (e) { anchorTimer = null; }
    try { window.addEventListener('resize', anchor); } catch (e) { /* 忽略 */ }

    let disposed = false;
    let retryTimer = null;
    let unsubList = null;
    let unsubSession = null;
    let watchedId = null;
    let lastRunning = null;
    let thinking = false;

    const sessionsOf = () => {
      try { return ctx.sessions || ctx.get('sessions'); } catch (e) { return undefined; }
    };
    const uiSessionOf = () => {
      try { return ctx.uiSession || ctx.get('uiSession'); } catch (e) { return undefined; }
    };

    /*
     * 0.2.2 删掉了 SessionListState.current。当前主视图会话改为在 byId 里
     * 找 retainedBy.mainView > 0 的那条 —— 宿主自己的 publishMain 就是这么判断的。
     */
    const mainIdOf = (sessions) => {
      try {
        const snap = sessions.list.getSnapshot();
        if (snap === null || typeof snap !== 'object') return undefined;
        const ids = Array.isArray(snap.ids) ? snap.ids : Object.keys(snap.byId || {});
        for (const id of ids) {
          const row = snap.byId && snap.byId[id];
          if (row && row.retainedBy && (row.retainedBy.mainView || 0) > 0) return id;
        }
      } catch (e) { /* 读不到就当没有 */ }
      return undefined;
    };

    // 权威的 running 位：优先 uiSession.sessionStatus（实时），回落到列表行。
    // 读不到时返回 null —— null 是"还没就绪"，不是 false。
    const runningOf = (sessions, uiSession, id) => {
      try {
        const statuses = uiSession && uiSession.sessionStatus && uiSession.sessionStatus.getSnapshot();
        const status = statuses && typeof statuses.get === 'function' ? statuses.get(id) : undefined;
        if (status && typeof status.running === 'boolean') return status.running;
      } catch (e) { /* 回落到列表 */ }
      try {
        const row = sessions.list.getSnapshot().byId[id];
        if (row && typeof row.running === 'boolean') return row.running;
      } catch (e) { /* 回落到 null */ }
      return null;
    };

    // 显隐同时受"在跑"和"表情开关"两个条件约束。
    const paint = () => {
      let on = false;
      try {
        const s = controller.getSnapshot();
        on = thinking && s.enabled && s.stickers;
      } catch (e) { on = false; }
      if (on) document.documentElement.setAttribute(THINKING_ATTR, '');
      else document.documentElement.removeAttribute(THINKING_ATTR);
    };

    const detachSession = () => {
      if (typeof unsubSession === 'function') {
        try { unsubSession(); } catch (e) { /* 忽略 */ }
      }
      unsubSession = null;
      watchedId = null;
      lastRunning = null;
    };

    function bind() {
      if (disposed) return;
      if (retryTimer !== null) { clearTimeout(retryTimer); retryTimer = null; }

      const sessions = sessionsOf();
      if (sessions === undefined || sessions === null
        || !sessions.list || typeof sessions.list.getSnapshot !== 'function') {
        // web boot 并发挂载所有插件行，服务晚到是正常的：重试，不要放弃。
        retryTimer = setTimeout(bind, SERVICE_RETRY_MS);
        return;
      }
      const uiSession = uiSessionOf();

      if (unsubList === null && typeof sessions.list.subscribe === 'function') {
        try {
          const u = sessions.list.subscribe(bind);
          unsubList = typeof u === 'function' ? u : null;
        } catch (e) { unsubList = null; }
      }

      const id = mainIdOf(sessions);
      if (id === undefined) { detachSession(); thinking = false; paint(); return; }
      if (id === watchedId && unsubSession !== null) return;

      detachSession();
      watchedId = id;
      // 首个可读值直接当状态用（不是基线）：切进一个已经在跑的会话，她就该出现。
      lastRunning = runningOf(sessions, uiSession, id);
      thinking = lastRunning === true;
      paint();

      const apply = () => {
        const next = runningOf(sessions, uiSession, id);
        if (next === null || next === lastRunning) return;
        const wasRunning = lastRunning === true;
        lastRunning = next;
        thinking = next;
        paint();
        if (wasRunning && next === false) playComplete();
      };

      let u = null;
      const statuses = uiSession && uiSession.sessionStatus;
      try {
        if (statuses && typeof statuses.subscribe === 'function') u = statuses.subscribe(apply);
      } catch (e) { u = null; }

      if (typeof u !== 'function') {
        let face = null;
        try {
          const binding = sessions.binding(id);
          if (binding !== undefined && binding !== null) face = binding.session;
        } catch (e) { face = null; }
        if (face && typeof face.subscribe === 'function') {
          try { u = face.subscribe(apply); } catch (e) { u = null; }
        }
      }

      unsubSession = typeof u === 'function' ? u : null;
      if (unsubSession === null) watchedId = null;
    }

    bind();
    const offController = controller.subscribe(paint);

    return () => {
      disposed = true;
      if (retryTimer !== null) { clearTimeout(retryTimer); retryTimer = null; }
      offController();
      detachSession();
      if (typeof unsubList === 'function') {
        try { unsubList(); } catch (e) { /* 忽略 */ }
      }
      unsubList = null;
      try { window.removeEventListener('resize', anchor); } catch (e) { /* 忽略 */ }
      if (anchorTimer !== null) { clearInterval(anchorTimer); anchorTimer = null; }
      node.remove();
      URL.revokeObjectURL(url);
      URL.revokeObjectURL(completeUrl);
      document.documentElement.removeAttribute(THINKING_ATTR);
    };
  });

  // 8) 语言包 + 设置卡片
  ctx.effect(() => ctx.locale.register('settings.nier', dictionaries));
  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'nier-theme',
    order: 13,
    locale: 'settings.nier',
    inject: () => ({ controller }),
  }, makeCard(React, assets)));
}

export { OVERRIDES };
