/* ============================================================
 *  Material Lite JS  v2.0
 *  离线 Material 3 组件库 · 零依赖 · SVG 图标 · 一个 JS 文件
 *  用法: <script src="material-lite.js"></script>
 *        <script>ML.init()</script>
 * ============================================================ */
(function(global){
'use strict';

/* ══════════════════════════════════════════════
   1. SVG 图标库 (Material Symbols 风格, 24x24)
   ══════════════════════════════════════════════ */
var ICONS = {
  // 导航
  home: '<path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3z"/>',
  search: '<path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
  favorite: '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>',
  favorite_border: '<path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z"/>',
  person: '<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>',
  settings: '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>',
  // 操作
  add: '<path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>',
  close: '<path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>',
  check: '<path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>',
  delete: '<path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>',
  edit: '<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 000-1.41l-2.34-2.34a.996.996 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>',
  share: '<path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>',
  refresh: '<path d="M17.65 6.35A7.958 7.958 0 0012 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0112 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>',
  copy: '<path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>',
  download: '<path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>',
  upload: '<path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/>',
  // 媒体
  camera: '<path d="M12 15.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z"/><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>',
  photo: '<path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>',
  music: '<path d="M12 3v9.28a4.39 4.39 0 00-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>',
  // 通知
  notifications: '<path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>',
  info: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>',
  warning: '<path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>',
  error: '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>',
  // 文件
  folder: '<path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>',
  file: '<path d="M6 2c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6H6zm7 7V3.5L18.5 9H13z"/>',
  menu: '<path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>',
  more_vert: '<path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>',
  arrow_back: '<path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>',
  arrow_forward: '<path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>',
  chevron_left: '<path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>',
  chevron_right: '<path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>',
  visibility: '<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>',
  lock: '<path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>',
  logout: '<path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>',
  calendar: '<path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>',
  location: '<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>',
  phone: '<path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>',
  email: '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
  shopping_cart: '<path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>',
  star: '<path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>',
  star_border: '<path d="M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z"/>',
  build: '<path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/>',
};

/* ══════════════════════════════════════════════
   2. 注入 CSS 样式
   ══════════════════════════════════════════════ */
var CSS = `
:root{
  --ml-primary:#6750A4;--ml-on-primary:#FFF;
  --ml-primary-container:#EADDFF;--ml-on-primary-container:#21005D;
  --ml-secondary:#625B71;--ml-secondary-container:#E8DEF8;--ml-on-secondary-container:#1D192B;
  --ml-surface:#FFFBFE;--ml-surface-variant:#E7E0EC;
  --ml-on-surface:#1C1B1F;--ml-on-surface-variant:#49454F;
  --ml-outline:#79747E;--ml-error:#BA1A1A;--ml-error-container:#FFDAD6;
  --ml-radius-sm:8px;--ml-radius-md:12px;--ml-radius-lg:16px;--ml-radius-xl:28px;--ml-radius-full:9999px;
  --ml-shadow-1:0 1px 3px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.24);
  --ml-shadow-2:0 2px 6px rgba(0,0,0,.15);
  --ml-shadow-3:0 4px 12px rgba(0,0,0,.18);
  --ml-shadow-4:0 8px 24px rgba(0,0,0,.2);
  --ml-ease:cubic-bezier(.4,0,.2,1);--ml-dur:.2s;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,'Roboto','Noto Sans SC',sans-serif;background:var(--ml-surface);color:var(--ml-on-surface);line-height:1.5;-webkit-font-smoothing:antialiased}

/* ── Icon ── */
.ml-icon{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex-shrink:0}
.ml-icon svg{width:100%;height:100%;fill:currentColor}
.ml-icon-sm{width:18px;height:18px}
.ml-icon-lg{width:32px;height:32px}
.ml-icon-xl{width:48px;height:48px}

/* ── Button ── */
.ml-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 24px;font-size:14px;font-weight:500;border:none;border-radius:var(--ml-radius-full);cursor:pointer;letter-spacing:.5px;transition:all var(--ml-dur) var(--ml-ease);-webkit-tap-highlight-color:transparent;user-select:none;white-space:nowrap}
.ml-btn:active{transform:scale(.96)}
.ml-btn-filled{background:var(--ml-primary);color:var(--ml-on-primary);box-shadow:var(--ml-shadow-1)}
.ml-btn-filled:hover{box-shadow:var(--ml-shadow-2)}
.ml-btn-outlined{background:transparent;color:var(--ml-primary);border:1px solid var(--ml-outline)}
.ml-btn-outlined:hover{background:var(--ml-primary-container)}
.ml-btn-text{background:transparent;color:var(--ml-primary)}
.ml-btn-text:hover{background:var(--ml-primary-container)}
.ml-btn-tonal{background:var(--ml-secondary-container);color:var(--ml-on-secondary-container)}
.ml-btn-danger{background:var(--ml-error);color:#fff;box-shadow:var(--ml-shadow-1)}
.ml-btn-block{display:flex;width:100%}
.ml-btn-sm{padding:6px 16px;font-size:13px}
.ml-btn-lg{padding:14px 32px;font-size:16px}

/* ── FAB ── */
.ml-fab{position:fixed;right:20px;bottom:20px;width:56px;height:56px;border-radius:var(--ml-radius-lg);background:var(--ml-primary-container);color:var(--ml-on-primary-container);border:none;cursor:pointer;box-shadow:var(--ml-shadow-3);display:flex;align-items:center;justify-content:center;transition:all var(--ml-dur) var(--ml-ease);z-index:100}
.ml-fab:active{transform:scale(.92)}
.ml-fab-primary{background:var(--ml-primary);color:var(--ml-on-primary)}

/* ── Card ── */
.ml-card{background:var(--ml-surface);border-radius:var(--ml-radius-lg);padding:16px;margin:12px 0;box-shadow:var(--ml-shadow-1);transition:box-shadow var(--ml-dur)}
.ml-card:hover{box-shadow:var(--ml-shadow-2)}
.ml-card-title{font-size:16px;font-weight:500;margin-bottom:8px;display:flex;align-items:center;gap:8px}
.ml-card-subtitle{font-size:14px;color:var(--ml-on-surface-variant)}

/* ── TextField ── */
.ml-field{margin:12px 0;position:relative}
.ml-field-label{display:block;font-size:12px;color:var(--ml-on-surface-variant);margin-bottom:4px;margin-left:4px;transition:color var(--ml-dur)}
.ml-field-input{width:100%;padding:12px 16px;font-size:16px;border:1px solid var(--ml-outline);border-radius:var(--ml-radius-sm);background:transparent;outline:none;transition:all var(--ml-dur) var(--ml-ease)}
.ml-field-input:focus{border-color:var(--ml-primary);border-width:2px;padding:11px 15px}
.ml-field-error .ml-field-input{border-color:var(--ml-error)}
.ml-field-error-msg{font-size:12px;color:var(--ml-error);margin-top:4px;margin-left:4px;display:none}
.ml-field-error .ml-field-error-msg{display:block}
textarea.ml-field-input{min-height:80px;resize:vertical}

/* ── Switch ── */
.ml-switch-row{display:flex;align-items:center;justify-content:space-between;padding:12px 0}
.ml-switch-label{font-size:15px;display:flex;align-items:center;gap:8px}
.ml-switch{position:relative;width:52px;height:32px;border-radius:var(--ml-radius-full);background:var(--ml-surface-variant);border:2px solid var(--ml-outline);cursor:pointer;transition:all var(--ml-dur) var(--ml-ease);flex-shrink:0}
.ml-switch::after{content:'';position:absolute;width:16px;height:16px;border-radius:50%;background:var(--ml-outline);top:6px;left:6px;transition:all var(--ml-dur) var(--ml-ease)}
.ml-switch.on{background:var(--ml-primary);border-color:var(--ml-primary)}
.ml-switch.on::after{background:var(--ml-on-primary);left:26px;width:20px;height:20px;top:4px}

/* ── Checkbox ── */
.ml-checkbox-row{display:flex;align-items:center;gap:12px;padding:10px 0;cursor:pointer}
.ml-checkbox{width:20px;height:20px;border-radius:var(--ml-radius-sm);border:2px solid var(--ml-outline);display:flex;align-items:center;justify-content:center;transition:all var(--ml-dur) var(--ml-ease);flex-shrink:0}
.ml-checkbox.checked{background:var(--ml-primary);border-color:var(--ml-primary)}
.ml-checkbox.checked .ml-icon{width:14px;height:14px;color:#fff}

/* ── Radio ── */
.ml-radio-row{display:flex;align-items:center;gap:12px;padding:10px 0;cursor:pointer}
.ml-radio{width:20px;height:20px;border-radius:50%;border:2px solid var(--ml-outline);display:flex;align-items:center;justify-content:center;transition:all var(--ml-dur) var(--ml-ease);flex-shrink:0}
.ml-radio.selected{border-color:var(--ml-primary)}
.ml-radio.selected::after{content:'';width:10px;height:10px;border-radius:50%;background:var(--ml-primary)}

/* ── Slider ── */
.ml-slider-wrap{padding:12px 0}
.ml-slider-label{font-size:13px;color:var(--ml-on-surface-variant);margin-bottom:8px;display:flex;justify-content:space-between}
.ml-slider{width:100%;height:4px;border-radius:2px;background:var(--ml-primary-container);outline:none;-webkit-appearance:none}
.ml-slider::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:var(--ml-primary);cursor:pointer;box-shadow:var(--ml-shadow-1)}

/* ── Chip ── */
.ml-chip{display:inline-flex;align-items:center;gap:6px;padding:6px 16px;font-size:13px;border-radius:var(--ml-radius-full);border:1px solid var(--ml-outline);background:transparent;color:var(--ml-on-surface-variant);cursor:pointer;margin:4px;transition:all var(--ml-dur) var(--ml-ease)}
.ml-chip.active{background:var(--ml-secondary-container);color:var(--ml-on-secondary-container);border-color:transparent}
.ml-chip-filled{background:var(--ml-primary-container);color:var(--ml-on-primary-container);border-color:transparent}

/* ── List ── */
.ml-list{border-radius:var(--ml-radius-lg);overflow:hidden}
.ml-list-item{display:flex;align-items:center;gap:16px;padding:12px 16px;cursor:pointer;transition:background var(--ml-dur);border-bottom:1px solid var(--ml-surface-variant)}
.ml-list-item:last-child{border-bottom:none}
.ml-list-item:hover{background:var(--ml-surface-variant)}
.ml-list-text{flex:1}
.ml-list-title{font-size:16px;font-weight:500}
.ml-list-desc{font-size:13px;color:var(--ml-on-surface-variant)}

/* ── Progress ── */
.ml-progress{height:4px;background:var(--ml-primary-container);border-radius:2px;overflow:hidden;margin:12px 0}
.ml-progress-bar{height:100%;background:var(--ml-primary);border-radius:2px;transition:width .3s var(--ml-ease)}
.ml-spinner{width:24px;height:24px;border:3px solid var(--ml-primary-container);border-top-color:var(--ml-primary);border-radius:50%;animation:ml-spin .8s linear infinite;display:inline-block}
@keyframes ml-spin{to{transform:rotate(360deg)}}

/* ── Dialog ── */
.ml-dialog-overlay{position:fixed;inset:0;background:rgba(0,0,0,.4);display:none;align-items:center;justify-content:center;z-index:200;padding:24px}
.ml-dialog-overlay.show{display:flex}
.ml-dialog{background:var(--ml-surface);border-radius:var(--ml-radius-xl);padding:24px;width:100%;max-width:340px;box-shadow:var(--ml-shadow-4);animation:ml-slideUp .25s var(--ml-ease)}
@keyframes ml-slideUp{from{transform:translateY(20px);opacity:0}to{transform:translateY(0);opacity:1}}
.ml-dialog-title{font-size:22px;font-weight:500;margin-bottom:16px;display:flex;align-items:center;gap:8px}
.ml-dialog-body{font-size:14px;color:var(--ml-on-surface-variant);margin-bottom:24px;line-height:1.6}
.ml-dialog-actions{display:flex;justify-content:flex-end;gap:8px}

/* ── Snackbar ── */
.ml-snackbar{position:fixed;bottom:80px;left:16px;right:16px;background:#313033;color:#F4EFF4;padding:14px 16px;border-radius:var(--ml-radius-sm);font-size:14px;box-shadow:var(--ml-shadow-3);display:flex;align-items:center;justify-content:space-between;transform:translateY(100px);opacity:0;transition:all .3s var(--ml-ease);z-index:300;max-width:600px;margin:0 auto}
.ml-snackbar.show{transform:translateY(0);opacity:1}
.ml-snackbar-action{background:none;border:none;color:#D0BCFF;font-weight:500;cursor:pointer;white-space:nowrap;margin-left:12px;font-size:14px}

/* ── Nav Bar ── */
.ml-nav-bar{position:fixed;bottom:0;left:0;right:0;display:flex;background:var(--ml-surface);border-top:1px solid var(--ml-surface-variant);padding:8px 0;z-index:100;max-width:600px;margin:0 auto}
.ml-nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px;cursor:pointer;border:none;background:none;color:var(--ml-on-surface-variant);font-size:11px;transition:color var(--ml-dur);font-family:inherit}
.ml-nav-item.active{color:var(--ml-primary)}

/* ── App Bar (顶部栏) ── */
.ml-app-bar{position:sticky;top:0;display:flex;align-items:center;gap:16px;padding:12px 16px;background:var(--ml-surface);z-index:50;box-shadow:var(--ml-shadow-1)}
.ml-app-bar-title{font-size:20px;font-weight:500;flex:1}

/* ── Divider ── */
.ml-divider{border:none;border-top:1px solid var(--ml-surface-variant);margin:16px 0}

/* ── Section Title ── */
.ml-section-title{font-size:13px;font-weight:500;color:var(--ml-primary);text-transform:uppercase;letter-spacing:1px;margin:24px 0 8px;padding-left:4px}

/* ── Badge ── */
.ml-badge{position:relative;display:inline-flex}
.ml-badge-dot{position:absolute;top:-4px;right:-4px;width:8px;height:8px;border-radius:50%;background:var(--ml-error)}
.ml-badge-count{position:absolute;top:-8px;right:-8px;min-width:18px;height:18px;border-radius:9px;background:var(--ml-error);color:#fff;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:0 5px}

/* ── Tabs ── */
.ml-tabs{display:flex;border-bottom:2px solid var(--ml-surface-variant);margin:12px 0}
.ml-tab{flex:1;padding:12px;text-align:center;font-size:14px;font-weight:500;color:var(--ml-on-surface-variant);cursor:pointer;border:none;background:none;position:relative;transition:color var(--ml-dur);font-family:inherit}
.ml-tab.active{color:var(--ml-primary)}
.ml-tab.active::after{content:'';position:absolute;bottom:-2px;left:0;right:0;height:2px;background:var(--ml-primary);border-radius:1px}

/* ── Tooltip ── */
.ml-tooltip-wrap{position:relative;display:inline-flex}
.ml-tooltip{position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);background:#313033;color:#F4EFF4;padding:6px 12px;border-radius:var(--ml-radius-sm);font-size:12px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity var(--ml-dur);z-index:10}
.ml-tooltip-wrap:hover .ml-tooltip{opacity:1}

/* ── Banner ── */
.ml-banner{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:var(--ml-radius-sm);margin:8px 0;font-size:14px}
.ml-banner-info{background:var(--ml-primary-container);color:var(--ml-on-primary-container)}
.ml-banner-error{background:var(--ml-error-container);color:var(--ml-error)}
.ml-banner-success{background:#DFF6DD;color:#0F6E0F}
`;

/* ══════════════════════════════════════════════
   3. 组件工厂
   ══════════════════════════════════════════════ */

// SVG 图标生成
function icon(name, size){
  var path = ICONS[name];
  if(!path) return '';
  var cls = 'ml-icon' + (size ? ' ml-icon-' + size : '');
  return '<span class="'+cls+'"><svg viewBox="0 0 24 24">'+path+'</svg></span>';
}

// 按钮
function button(text, opts){
  opts = opts || {};
  var cls = 'ml-btn ml-btn-' + (opts.variant || 'filled');
  if(opts.block) cls += ' ml-btn-block';
  if(opts.size) cls += ' ml-btn-' + opts.size;
  var ic = opts.icon ? icon(opts.icon) : '';
  return '<button class="'+cls+'"'+(opts.onclick?' onclick="'+opts.onclick+'"':'')+'>'+ic+text+'</button>';
}

// FAB
function fab(iconName, opts){
  opts = opts || {};
  var cls = 'ml-fab' + (opts.primary ? ' ml-fab-primary' : '');
  return '<button class="'+cls+'"'+(opts.onclick?' onclick="'+opts.onclick+'"':'')+'>'+icon(iconName)+'</button>';
}

// 卡片
function card(title, body, opts){
  opts = opts || {};
  var ic = opts.icon ? icon(opts.icon) : '';
  var titleHtml = title ? '<div class="ml-card-title">'+ic+title+'</div>' : '';
  return '<div class="ml-card">'+titleHtml+'<div class="ml-card-subtitle">'+body+'</div>'+(opts.actions||'')+'</div>';
}

// 输入框
function textField(label, opts){
  opts = opts || {};
  var errClass = opts.error ? ' ml-field-error' : '';
  var type = opts.type || 'text';
  var id = opts.id || '';
  return '<div class="ml-field'+errClass+'">'+
    '<input class="ml-field-input" type="'+type+'" placeholder=" "'+(id?' id="'+id+'"':'')+(opts.value?' value="'+opts.value+'"':'')+'>'+
    '<label class="ml-field-label">'+label+'</label>'+
    (opts.error?'<div class="ml-field-error-msg">'+opts.error+'</div>':'')+
    '</div>';
}

// 开关
function toggle(label, on, opts){
  opts = opts || {};
  var id = opts.id || '';
  return '<div class="ml-switch-row">'+
    '<span class="ml-switch-label">'+(opts.icon?icon(opts.icon,'sm'):'')+label+'</span>'+
    '<div class="ml-switch'+(on?' on':'')+'"'+(id?' id="'+id+'"':'')+' onclick="this.classList.toggle(\'on\')"></div>'+
    '</div>';
}

// 复选框
function checkbox(label, checked, opts){
  opts = opts || {};
  return '<div class="ml-checkbox-row" onclick="this.querySelector(\'.ml-checkbox\').classList.toggle(\'checked\')">'+
    '<div class="ml-checkbox'+(checked?' checked':'')+'">'+(checked?icon('check'):'')+'</div>'+
    '<span>'+label+'</span></div>';
}

// 单选
function radio(label, selected, group){
  return '<div class="ml-radio-row" onclick="ML._selectRadio(this,\''+group+'\')">'+
    '<div class="ml-radio'+(selected?' selected':'')+'"></div><span>'+label+'</span></div>';
}

// 滑块
function slider(label, value, opts){
  opts = opts || {};
  var id = opts.id || 'ml-s-' + Math.random().toString(36).substr(2,6);
  return '<div class="ml-slider-wrap">'+
    '<div class="ml-slider-label"><span>'+label+'</span><span id="'+id+'-val">'+value+'</span></div>'+
    '<input class="ml-slider" type="range" min="'+(opts.min||0)+'" max="'+(opts.max||100)+'" value="'+value+'" oninput="document.getElementById(\''+id+'-val\').textContent=this.value">'+
    '</div>';
}

// Chip
function chip(text, opts){
  opts = opts || {};
  var cls = 'ml-chip' + (opts.active?' active':'') + (opts.filled?' ml-chip-filled':'');
  var ic = opts.icon ? icon(opts.icon,'sm') : '';
  return '<span class="'+cls+'"'+(opts.onclick?' onclick="'+opts.onclick+'"':'')+'>'+ic+text+'</span>';
}

// 列表项
function listItem(iconName, title, desc, opts){
  opts = opts || {};
  return '<div class="ml-list-item"'+(opts.onclick?' onclick="'+opts.onclick+'"':'')+'>'+
    (iconName?icon(iconName):'')+
    '<div class="ml-list-text"><div class="ml-list-title">'+title+'</div><div class="ml-list-desc">'+desc+'</div></div>'+
    '</div>';
}

// 进度条
function progress(pct){
  return '<div class="ml-progress"><div class="ml-progress-bar" style="width:'+pct+'%"></div></div>';
}

// 加载中
function spinner(){
  return '<span class="ml-spinner"></span>';
}

// 对话框
function dialog(title, body, actions){
  var id = 'ml-d-' + Math.random().toString(36).substr(2,6);
  var html = '<div class="ml-dialog-overlay" id="'+id+'" onclick="if(event.target===this)ML.hideDialog(\''+id+'\')">'+
    '<div class="ml-dialog">'+
    '<div class="ml-dialog-title">'+title+'</div>'+
    '<div class="ml-dialog-body">'+body+'</div>'+
    '<div class="ml-dialog-actions">'+actions+'</div>'+
    '</div></div>';
  return {html:html, id:id, show:function(){document.getElementById(this.id).classList.add('show')}, hide:function(){document.getElementById(this.id).classList.remove('show')}};
}

// Snackbar
function snackbar(msg){
  var el = document.getElementById('ml-snackbar');
  if(!el){
    el = document.createElement('div');
    el.id = 'ml-snackbar';
    el.className = 'ml-snackbar';
    el.innerHTML = '<span id="ml-snackbar-msg"></span><button class="ml-snackbar-action" onclick="ML.hideSnackbar()">关闭</button>';
    document.body.appendChild(el);
  }
  document.getElementById('ml-snackbar-msg').textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(function(){el.classList.remove('show')}, 3000);
}

// 底部导航
function navBar(items){
  var html = '<div class="ml-nav-bar">';
  items.forEach(function(item, i){
    html += '<button class="ml-nav-item'+(i===0?' active':'')+'" onclick="ML._switchNav(this)">'+icon(item.icon)+'<span>'+item.label+'</span></button>';
  });
  html += '</div>';
  return html;
}

// 顶部应用栏
function appBar(title, opts){
  opts = opts || {};
  var left = opts.back ? '<button class="ml-btn ml-btn-text ml-btn-sm" onclick="'+(opts.backAction||'history.back()')+'">'+icon('arrow_back')+'</button>' : '';
  var actions = '';
  if(opts.actions){
    opts.actions.forEach(function(a){
      actions += '<button class="ml-btn ml-btn-text ml-btn-sm" onclick="'+a.action+'">'+icon(a.icon)+'</button>';
    });
  }
  return '<div class="ml-app-bar">'+left+'<span class="ml-app-bar-title">'+title+'</span>'+actions+'</div>';
}

// Tabs
function tabs(items, activeIdx){
  var html = '<div class="ml-tabs">';
  items.forEach(function(item, i){
    html += '<button class="ml-tab'+(i===(activeIdx||0)?' active':'')+'" onclick="ML._switchTab(this)">'+item+'</button>';
  });
  html += '</div>';
  return html;
}

// Badge
function badge(content, count){
  var badgeHtml = count ? '<span class="ml-badge-count">'+count+'</span>' : '<span class="ml-badge-dot"></span>';
  return '<span class="ml-badge">'+content+badgeHtml+'</span>';
}

// Banner
function banner(type, text, iconName){
  return '<div class="ml-banner ml-banner-'+type+'">'+(iconName?icon(iconName):'')+'<span>'+text+'</span></div>';
}

// Tooltip
function tooltip(text, content){
  return '<span class="ml-tooltip-wrap"><span class="ml-tooltip">'+text+'</span>'+content+'</span>';
}

/* ══════════════════════════════════════════════
   4. 公开 API
   ══════════════════════════════════════════════ */
var ML = {
  // 版本
  version: '2.0.0',

  // 初始化：注入 CSS
  init: function(){
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
  },

  // 图标
  icon: icon,
  icons: Object.keys(ICONS),

  // 组件
  button: button,
  fab: fab,
  card: card,
  textField: textField,
  toggle: toggle,
  checkbox: checkbox,
  radio: radio,
  slider: slider,
  chip: chip,
  listItem: listItem,
  progress: progress,
  spinner: spinner,
  dialog: dialog,
  snackbar: snackbar,
  navBar: navBar,
  appBar: appBar,
  tabs: tabs,
  badge: badge,
  banner: banner,
  tooltip: tooltip,

  // 对话框控制
  showDialog: function(id){document.getElementById(id).classList.add('show')},
  hideDialog: function(id){document.getElementById(id).classList.remove('show')},

  // Snackbar 控制
  hideSnackbar: function(){
    var el = document.getElementById('ml-snackbar');
    if(el) el.classList.remove('show');
  },

  // 内部方法
  _selectRadio: function(el, group){
    var container = el.parentElement;
    while(container && !container.querySelector('.ml-radio')) container = container.parentElement;
    // 找到同组所有 radio row
    var rows = document.querySelectorAll('.ml-radio-row');
    rows.forEach(function(r){
      var radioEl = r.querySelector('.ml-radio');
      if(radioEl){
        // 简单策略：清除同层级所有 selected
        var parent = r.parentElement;
        if(parent === el.parentElement.parentElement){
          radioEl.classList.remove('selected');
        }
      }
    });
    el.querySelector('.ml-radio').classList.add('selected');
  },
  _switchNav: function(el){
    el.parentElement.querySelectorAll('.ml-nav-item').forEach(function(n){n.classList.remove('active')});
    el.classList.add('active');
  },
  _switchTab: function(el){
    el.parentElement.querySelectorAll('.ml-tab').forEach(function(n){n.classList.remove('active')});
    el.classList.add('active');
  },
};

// 挂载到全局
global.ML = ML;

})(window);
