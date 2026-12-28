/*
 * PGFOX888 • Popup ทางเข้าลัด
 * Load from GitHub Pages on a homepage using
 * <script src="https://pgfox888.github.io/script.js"></script>
 * Optional trigger on the same page: <button data-pgfox888-open>ทางเข้า VIP</button>
 */
(() => {
  'use strict';
  const script = document.currentScript;
  const ownPage = script?.hasAttribute('data-pgfox888-page');
  const base = script?.src || 'https://pgfox888.github.io/';
  const config = {
    main: 'https://pgfox888.com/',
    vip: 'https://pgfox888vip.com/pgfox888',
    line: 'https://pgfox888vip.com/line-pgfox888',
    logo: './pgfox888-logo.webp',
    banner: './pgfox888-banner.webp',
    paths: ['/', '/index.html'],
    delay: 1000,
    frequency: 'every-load' // 'every-load', 'once-per-session', 'once-per-day'
  };
  const hostId = 'pgfox888-popup';
  if (!ownPage && config.paths.length && !config.paths.includes(location.pathname)) return;

  const key = 'pgfox888:lastShown';
  function allowed() {
    try {
      if (config.frequency === 'once-per-session') return !sessionStorage.getItem(key);
      if (config.frequency === 'once-per-day') return Date.now() - Number(localStorage.getItem(key)) > 86400000;
    } catch { /* Storage can be disabled. */ }
    return true;
  }
  function markShown() {
    try {
      if (config.frequency === 'once-per-session') sessionStorage.setItem(key, '1');
      if (config.frequency === 'once-per-day') localStorage.setItem(key, String(Date.now()));
    } catch { /* Popup functionality does not require storage. */ }
  }

  const css = `
        :host { all:initial; display:block; width:0; height:0; color-scheme:dark }
        *, *::before, *::after { box-sizing:border-box }
        dialog {
          --edge:20px;
          border:0; margin:auto; padding:0; inset:0; position:fixed;
          background:transparent; width:min(370px, calc(100% - 30px));
          max-width:none; max-height:calc(100vh - 24px); max-height:calc(100dvh - 24px);
          overflow:auto; overscroll-behavior:contain; border-radius:20px;
          color:#fff; direction:ltr; font:400 16px/1.4 "Leelawadee UI","Noto Sans Thai","Thonburi","Segoe UI",Tahoma,Arial,sans-serif;
          text-align:left; -webkit-text-size-adjust:100%; scrollbar-width:thin; scrollbar-color:#ff962f7d transparent;
          box-shadow:0 25px 60px #000b,0 0 26px #f4771328;
        }
        dialog[open] { animation:pgxFinal3DEntrance .4s cubic-bezier(.25,1,.2,1.05) both }
        dialog::backdrop { background:rgba(8,5,3,.69); backdrop-filter:blur(8px); -webkit-backdrop-filter:blur(8px);
          animation:pgxFinalFadeIn .3s ease-out; }
        button,a { font:inherit; color:inherit; text-decoration:none; padding:0; background:none;
          cursor:pointer; -webkit-tap-highlight-color:transparent; touch-action:manipulation }
        button { appearance:none }
        :focus-visible { outline:2px solid #ffbd76; outline-offset:2px }
        #pgx_final_container {
          position:relative; width:100%; overflow:hidden; border-radius:20px; border:1px solid transparent;
          background:linear-gradient(150deg,#372116 0%,#202020 50%,#141414 100%) padding-box,
            linear-gradient(140deg,#ffae53b8,#99542276 45%,#fd73089d 96%) border-box;
          box-shadow:inset 0 1px 1px #ffffff0c;
        }

    @keyframes pgxFinalFadeIn {
        from { opacity: 0; backdrop-filter: blur(0px); -webkit-backdrop-filter: blur(0px); }
        to { opacity: 1; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
    }
    @keyframes pgxFinal3DEntrance {
        0% {
            opacity: 0;
            transform: perspective(1000px) rotateX(12deg) scale(0.9) translateY(40px);
            filter: blur(4px);
        }
        100% {
            opacity: 1;
            transform: perspective(1000px) rotateX(0deg) scale(1) translateY(0);
            filter: blur(0px);
        }
    }

    @keyframes pgxShieldPulse {
        0%, 100% { transform: scale(1); filter: drop-shadow(0 0 2px rgba(255, 150, 47, 0.4)); }
        50% { transform: scale(1.08); filter: drop-shadow(0 0 10px rgba(255, 150, 47, 0.8)); }
    }

    /* Custom mouse spotlight tracker glow */
    #pgx_glow_effect {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: radial-gradient(320px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255, 150, 47, 0.09), transparent 80%);
        transition: background 0.15s ease;
        z-index: 1;
    }

    #pgx_final_close {
        position: absolute;
        top: 15px;
        right: 18px;
        width: 32px;
        height: 32px;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 150, 47, 0.2);
        border-radius: 50%;
        color: #ffe3ca;
        font-size: 20px;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 10;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    #pgx_final_close:hover { 
        transform: rotate(90deg) scale(1.08); 
        color: #fff; 
        border-color: rgba(255, 150, 47, 0.6);
        box-shadow: 0 0 10px rgba(255, 150, 47, 0.3);
    }
    #pgx_final_close:focus-visible {
        border-color: #ffab52;
        box-shadow: 0 0 0 2px rgba(255, 150, 47, 0.4);
    }

    .pgx-header {
        width: 100%;
        text-align: center;
        padding: 24px 20px 18px;
        border-bottom: 1px solid rgba(255, 150, 47, 0.12);
        position: relative;
        z-index: 2;
    }
    .pgx-header-logo {
        display: flex;
        justify-content: center;
        align-items: center;
    }
    .pgx-header-logo img {
        max-width: min(240px, 85%);
        width: auto;
        height: auto;
        max-height: 52px;
        object-fit: contain;
        display: block;
        filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.5));
    }
    .pgx-content-heading {
        margin: 0 0 16px;
        padding: 0;
        font-size: 18px;
        font-weight: 800;
        letter-spacing: 0.05em;
        line-height: 1.35;
        text-align: center;
        color: #ffab52;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
        position: relative;
        z-index: 2;
    }

    #pgx_final_content {
        padding: 18px 20px 24px;
        position: relative;
        z-index: 2;
    }

    /* Banner Wrapper and interactive styling */
    .pgx-banner-wrapper {
        width: 100%;
        margin-bottom: 15px;
        border-radius: 14px;
        overflow: hidden;
        border: 1px solid rgba(255, 150, 47, 0.25);
        box-shadow: 
            0 8px 20px rgba(0, 0, 0, 0.55), 
            inset 0 1px 0 rgba(255, 255, 255, 0.05);
        transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    .pgx-banner-wrapper:hover {
        border-color: rgba(255, 150, 47, 0.65);
        box-shadow: 0 10px 25px rgba(255, 150, 47, 0.25);
        transform: translateY(-2px);
    }
    .pgx-banner-wrapper a {
        display: block;
        width: 100%;
        height: 100%;
    }
    .pgx-banner-wrapper img {
        width: 100%;
        height: auto;
        display: block;
        object-fit: cover;
        transition: transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1);
    }
    .pgx-banner-wrapper:hover img {
        transform: scale(1.04);
    }

    .pgx-btn-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
    }

    .pgx-btn {
        position: relative;
        display: flex;
        align-items: center;
        text-decoration: none;
        padding: 13px 18px;
        border-radius: 12px;
        overflow: hidden;
        transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        border: 1px solid rgba(255, 255, 255, 0.05);
        background: rgba(255, 255, 255, 0.02);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }
    .pgx-btn:hover { 
        transform: translateY(-3px) scale(1.01);
        border-color: rgba(255, 255, 255, 0.15);
    }
    .pgx-btn:active { transform: translateY(-1px); }

    /* Glass Shine sweep on hover */
    .pgx-btn::before {
        content: '';
        position: absolute;
        top: 0; left: -150%;
        width: 100%; height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.14), transparent);
        transform: skewX(-20deg);
        transition: left 0.6s ease;
        z-index: 2;
    }
    .pgx-btn:hover::before {
        left: 150%;
    }

    .pgx-btn-icon-wrapper {
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.3s ease;
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
    }
    .pgx-btn:hover .pgx-btn-icon-wrapper {
        transform: scale(1.08) rotate(3deg);
    }
    .pgx-btn-svg {
        width: 20px;
        height: 20px;
        color: #fff;
        display: block;
    }

    .pgx-btn-text {
        display: flex;
        flex-direction: column;
        margin-left: 15px;
        text-align: left;
        flex: 1;
    }
    .pgx-btn-title { 
        color: #FFF; 
        font-size: 16px; 
        font-weight: 700; 
        letter-spacing: 0.02em;
        text-shadow: 0 1px 3px rgba(0,0,0,0.6);
    }
    .pgx-btn-sub { 
        color: #c6bdb4; 
        font-size: 11.5px; 
        margin-top: 1px; 
        font-weight: 500;
    }

    .pgx-btn-arrow {
        width: 18px;
        height: 18px;
        color: rgba(255, 150, 47, 0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
    }
    .pgx-btn-arrow svg {
        width: 100%;
        height: 100%;
    }
    .pgx-btn:hover .pgx-btn-arrow {
        color: #ffab52;
        transform: translateX(4px);
    }

    /* Custom Palette Glass colors */
    .pgx-line { 
        border-color: rgba(255, 150, 47, 0.3);
    }
    .pgx-line .pgx-btn-icon-wrapper {
        background: linear-gradient(135deg, rgba(18, 175, 116, 0.3) 0%, rgba(6, 125, 86, 0.1) 100%);
        border-color: rgba(49, 213, 155, 0.35);
    }
    .pgx-line:hover {
        background: rgba(255, 150, 47, 0.07);
        border-color: rgba(255, 150, 47, 0.8);
        box-shadow: 0 6px 20px rgba(244, 119, 19, 0.16), inset 0 1px 0 rgba(255,255,255,0.06);
    }

    .pgx-info-box {
        margin-top: 20px;
        padding: 16px;
        border-radius: 14px;
        text-align: left;
        line-height: 1.55;
        background: linear-gradient(165deg, rgba(50, 39, 32, 0.95) 0%, rgba(33, 29, 27, 0.98) 100%);
        border: 1px solid rgba(255, 173, 85, 0.22);
        border-left: 3px solid #F47713;
        box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.45),
            inset 0 1px 0 rgba(255, 255, 255, 0.05);
    }
    .pgx-info-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 10px;
        padding-bottom: 8px;
        border-bottom: 1px solid rgba(255, 173, 85, 0.12);
    }
    .pgx-info-badge {
        flex-shrink: 0;
        width: 30px;
        height: 30px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(180deg, rgba(255, 150, 47, 0.18) 0%, rgba(255, 150, 47, 0.04) 100%);
        border: 1px solid rgba(255, 150, 47, 0.32);
    }
    .pgx-shield-svg {
        width: 16px;
        height: 16px;
        color: #ffab52;
        display: block;
        animation: pgxShieldPulse 3s infinite ease-in-out;
    }
    .pgx-info-title {
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: 0.02em;
        color: #ffc572;
        margin: 0;
        flex: 1;
    }
    .pgx-info-desc {
        margin: 0;
        font-size: 12px;
        font-weight: 400;
        color: #e5dcd6;
        line-height: 1.6;
    }

    /* Click-To-Copy domain interface styling */
    .pgx-copy-container {
        margin-top: 14px;
        padding: 12px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.4);
        border: 1px solid rgba(255, 150, 47, 0.16);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
    }
    .pgx-copy-label {
        font-size: 11px;
        color: #c6bdb4;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        white-space: nowrap;
        text-align: center;
    }
    .pgx-copy-input-group {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        cursor: pointer;
        padding: 8px 12px;
        border-radius: 8px;
        background: rgba(255, 150, 47, 0.05);
        border: 1px solid rgba(255, 150, 47, 0.25);
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        width: 100%;
    }
    .pgx-copy-input-group:hover {
        background: rgba(255, 150, 47, 0.12);
        border-color: rgba(255, 150, 47, 0.5);
        box-shadow: 0 0 12px rgba(255, 150, 47, 0.15);
    }
    .pgx-copy-input-group:focus-visible {
        border-color: #ffab52;
        box-shadow: 0 0 0 2px rgba(255, 150, 47, 0.3);
    }
    .pgx-copy-val {
        font-size: 12px;
        font-weight: 700;
        color: #ffc572;
        letter-spacing: 0.03em;
    }
    .pgx-copy-icon {
        color: #ffab52;
        width: 14px;
        height: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.2s ease;
    }
    .pgx-copy-svg {
        width: 100%;
        height: 100%;
    }

    /* Copy success tooltip */
    .pgx-copy-tooltip {
        position: absolute;
        bottom: 125%;
        right: 0;
        background: #ffab52;
        color: #200a02;
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 4px;
        opacity: 0;
        transform: translateY(5px);
        pointer-events: none;
        transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.45);
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 4px;
        z-index: 100;
    }
    .pgx-copy-tooltip.active {
        opacity: 1;
        transform: translateY(0);
    }
    .pgx-copy-tooltip::after {
        content: '';
        position: absolute;
        top: 100%;
        right: 14px;
        border: 5px solid transparent;
        border-top-color: #ffab52;
    }

    .pgx-footer-text {
        margin-top: 18px;
        text-align: center;
        font-size: 11px;
        color: #bcafa8;
        letter-spacing: 0.02em;
        line-height: 1.6;
    }

    /* Accessibility: custom focus ring for keyboard navigation */
    .pgx-btn:focus-visible {
        border-color: #ffab52;
        box-shadow: 0 0 0 2.5px rgba(255, 150, 47, 0.5), inset 0 1px 0 rgba(255,255,255,0.15);
    }
    .pgx-header { padding:1px 20px 0; background:linear-gradient(100deg,rgba(61,24,0,.27),rgba(32,32,32,.52)) }
    .pgx-header-logo a { display:block; width:min(218px,69%); line-height:0; border-radius:12px }
    .pgx-header-logo img { max-width:100%; width:100%; max-height:none; height:auto }
    #pgx_final_close { top:50%; margin-top:-16px; right:18px }
    .pgx-content-heading { letter-spacing:.01em; font-size:18px; color:#fff5ea }
    .pgx-content-heading span { color:#FF962F }
    .pgx-banner-wrapper img { aspect-ratio:2 }
    .pgx-btn-sub { line-height:1.4 }
    .pgx-btn-svg { width:23px; height:23px }
    .pgx-info-title { font-size:13.5px; letter-spacing:0; color:#ffbc73 }
    .pgx-info-desc { font-size:11.5px; line-height:1.65; text-wrap:pretty }
    .pgx-copy-val { font:700 12px/1.4 Arial,sans-serif; letter-spacing:0; overflow-wrap:anywhere; user-select:all; -webkit-user-select:all }
    .pgx-copy-input-group { gap:7px; padding:8px 6px; min-height:36px }
    .pgx-copy-icon { flex:none }
    .pgx-copy-label { display:block; text-transform:none; line-height:1.4; padding-inline:6px; border-radius:4px }
    .pgx-copy-label:hover { color:#ffd59a; text-decoration:underline }
    .pgx-footer-text { font-size:10.5px; letter-spacing:0; line-height:1.5 }
    #pgx_final_content { padding:18px var(--edge) 22px }
    #pgx_final_close:focus-visible { outline:0; box-shadow:0 0 0 2px #ff962f38 }
    #pgx_glow_effect { background:radial-gradient(280px circle at var(--mouse-x,30%) var(--mouse-y,5%),#ff933019,transparent 85%) }
    .pgx-copy-input-group.done { border-color:#46efb8 }
    .pgx-copy-input-group.done .pgx-copy-icon { color:#46efb8 }
    @media(max-width:380px) {
      dialog { --edge:15px; width:calc(100% - 22px) }
      .pgx-header-logo a { width:185px }
      .pgx-info-box { padding:13px }
      .pgx-copy-container { padding:10px }
      .pgx-copy-val { font-size:clamp(10px,3.38vw,12px) }
      .pgx-footer-text { font-size:10px }
    }
    @media(max-width:335px) {
      dialog { --edge:12px; width:calc(100% - 18px) }
      .pgx-info-box { padding:10px }
      .pgx-btn { padding-inline:12px }
      .pgx-btn-text { margin-left:10px }
      .pgx-copy-container { padding-inline:7px }
      .pgx-info-title { font-size:12.5px }
      .pgx-btn-sub { font-size:11px }
    }
    @media(max-height:745px) {
      .pgx-header { padding-block:0 }
      .pgx-header-logo a { width:180px }
      #pgx_final_content { padding-block:11px 14px }
      .pgx-content-heading { margin-bottom:11px; font-size:17px }
      .pgx-banner-wrapper { margin-bottom:12px }
      .pgx-btn { padding-block:9px }
      .pgx-info-box { padding-block:12px; margin-top:13px }
      .pgx-info-head { padding-bottom:6px; margin-bottom:8px }
      .pgx-copy-container { padding-block:8px; margin-top:9px; gap:6px }
      .pgx-footer-text { margin-top:12px }
    }
    @media(max-height:659px) {
      .pgx-header-logo a { width:154px }
      #pgx_final_content { padding-block:8px 10px }
      .pgx-content-heading { margin-bottom:8px; font-size:16px }
      .pgx-banner-wrapper { margin-bottom:9px }
      .pgx-btn { padding-block:7px }
      .pgx-info-box { padding-block:9px; margin-top:10px }
      .pgx-info-head { margin-bottom:6px; padding-bottom:5px }
      .pgx-info-badge { width:24px; height:24px }
      .pgx-info-desc { font-size:11.5px; line-height:1.5 }
      .pgx-copy-container { gap:4px; padding-block:6px; margin-top:7px }
      .pgx-footer-text { margin-top:8px }
    }
    @media(prefers-reduced-motion:reduce) {
      *, *::before, *::after, dialog[open], dialog::backdrop { animation:none!important; transition:none!important }
    }
  `;

  const tick = '<svg class="pgx-copy-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>';
  const template = `
    <dialog id="pgx_final_overlay" lang="th" aria-labelledby="pgx_title">
        <div id="pgx_final_container">
            <div id="pgx_glow_effect"></div>
            <div class="pgx-header">
                <button type="button" class="close" id="pgx_final_close" aria-label="ปิดหน้าต่าง" autofocus>×</button>
                <div class="pgx-header-logo">
                    <a data-link="main" aria-label="เว็บไซต์หลัก PGFOX888"><img data-asset="logo" width="2048" height="682" alt="PGFOX888" decoding="async" loading="eager"></a>
                </div>
            </div>
            <div id="pgx_final_content">
                <h2 class="pgx-content-heading" id="pgx_title">PG<span>FOX</span>888 ทางเข้า <span>VIP</span></h2>
                <!-- PREMIUM BANNER -->
                <div class="pgx-banner-wrapper"><a data-link="line" aria-label="สอบถามทางเข้า VIP ผ่าน LINE"><img data-asset="banner" width="1774" height="887" alt="PGFOX888 เว็บตรง ทางเข้า VIP" decoding="async" loading="eager"></a></div>
                <div class="pgx-btn-grid" role="group" aria-label="ช่องทางด่วน">
                    <!-- LINE BUTTON -->
                    <a class="pgx-btn pgx-line" data-link="line">
                        <div class="pgx-btn-icon-wrapper">
                            <svg class="pgx-btn-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path fill="#fff" d="M28 15c0-5.45-5.36-9.9-12-9.9S4 9.55 4 15c0 4.85 4.3 8.93 10.2 9.77.9.16.92.48.77 1.43l-.2 1.25c-.06.4-.33 1.49 1.35.81 2.18-.87 7.31-4.56 9.54-7.35C27.12 19.11 28 17.45 28 15Z"/>
      <path d="M8.3 12.7v4.6h2.6m1.65-4.6v4.6m2.08 0v-4.6l3.34 4.6v-4.6m5.35 0h-3.1v4.6h3.1M20.4 15h2.7" stroke="#007d59" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
                        </div>
                        <div class="pgx-btn-text">
                            <span class="pgx-btn-title">LINE 💬</span>
                            <span class="pgx-btn-sub">ติดต่อฝ่ายบริการลูกค้า 24 ชม.</span>
                        </div>
                        <div class="pgx-btn-arrow" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                        </div>
                    </a>
                </div>
                <!-- VERIFIED INFO CONTAINER -->
                <div class="pgx-info-box" role="note">
                    <div class="pgx-info-head">
                        <div class="pgx-info-badge">
                            <svg class="pgx-shield-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                                <rect x="9" y="11" width="6" height="5" rx="1"/>
                                <path d="M10 11V9a2 2 0 1 1 4 0v2"/>
                            </svg>
                        </div>
                        <span class="pgx-info-title">ระบบความปลอดภัย PGFOX888</span>
                    </div>
                    <p class="pgx-info-desc">โปรดตรวจสอบชื่อเว็บไซต์ก่อนเข้าสู่ระบบ แตะลิงก์ด้านล่างเพื่อคัดลอกและเก็บไว้ใช้ครั้งต่อไป หากไม่แน่ใจว่าลิงก์ถูกต้อง ให้สอบถามทีมงานผ่าน LINE ก่อนทำรายการ</p>
                    <!-- INTERACTIVE CLIPBOARD COMPONENT -->
                    <div class="pgx-copy-container">
                        <button type="button" class="pgx-copy-input-group" id="copy" aria-label="คัดลอกลิงก์ VIP">
                            <span class="pgx-copy-val" dir="ltr"></span>
                            <span class="pgx-copy-icon" aria-hidden="true">
                                <svg class="pgx-copy-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                                </svg>
                            </span>
                            <span class="pgx-copy-tooltip" id="pgx_copy_tooltip" role="status" aria-live="polite"></span>
                        </button>
                        <a class="pgx-copy-label" data-link="vip" title="เปิดทางเข้า VIP">ลิงก์อย่างเป็นทางการ</a>
                    </div>
                </div>
                <div class="pgx-footer-text">
                    © ${new Date().getFullYear()} PGFOX888 สงวนลิขสิทธิ์
                </div>
            </div>
        </div>
    </dialog>
  `;

  function init() {
    if (document.getElementById(hostId) || typeof HTMLDialogElement === 'undefined' ||
        typeof HTMLDialogElement.prototype.showModal !== 'function' || !Element.prototype.attachShadow) return;
    const host = document.createElement('div');
    host.id = hostId;
    host.style.cssText = 'display:block!important;position:fixed!important;inset:0 auto auto 0!important;width:0!important;height:0!important';
    // Limit the custom favicon to the main PGFOX888 website.
    const primary = new URL(config.main).hostname;
    if (!ownPage && [primary,'www.'+primary].includes(location.hostname)) {
      const favicon = document.createElement('link');
      favicon.rel = 'icon';
      favicon.type = 'image/webp';
      favicon.href = new URL('./favicon.webp', base).href;
      document.head.append(favicon);
    }
    const root = host.attachShadow({ mode:'open' });
    root.innerHTML = template;
    const style = document.createElement('style');
    if (script?.nonce) style.nonce = script.nonce;
    style.textContent = css;
    root.prepend(style);
    const dialog = root.querySelector('dialog');
    const close = root.querySelector('.close');
    const copy = root.querySelector('#copy');
    const notice = root.querySelector('.pgx-copy-tooltip');
    const icon = root.querySelector('.pgx-copy-icon');
    const copyDefault = icon.innerHTML;
    const auto = allowed();
    let openTimer, feedbackTimer;

    root.querySelectorAll('a[data-link]').forEach(a => {
      a.href = config[a.dataset.link];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
    root.querySelector('.pgx-copy-val').textContent = config.vip;
    function loadImages() {
      root.querySelectorAll('img[data-asset]:not([src])').forEach(img => {
        img.src = new URL(config[img.dataset.asset], base).href;
      });
    }
    if (auto) loadImages();
    document.body.append(host);

    function openPopup() {
      clearTimeout(openTimer);
      if (dialog.open || !host.isConnected) return;
      loadImages();
      dialog.showModal();
      dialog.scrollTop = 0;
      host.setAttribute('data-visible','');
      markShown();
    }

    function clearFeedback() {
      clearTimeout(feedbackTimer);
      copy.classList.remove('done');
      icon.innerHTML = copyDefault;
      notice.classList.remove('active');
      notice.textContent = '';
    }
    function legacyCopy() {
      const field = document.createElement('textarea');
      field.value = config.vip;
      field.readOnly = true;
      field.style.cssText = 'position:absolute;opacity:0;top:0;left:0;width:1px;height:1px;font-size:16px';
      dialog.append(field);
      let ok = false;
      try {
        field.focus({preventScroll:true});
        field.select();
        field.setSelectionRange(0,field.value.length);
        ok = document.execCommand('copy');
      } catch { /* A manual copy is available via the visible address. */ }
      field.remove();
      copy.focus({preventScroll:true});
      return ok;
    }
    copy.addEventListener('click',async () => {
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(config.vip);
          ok = true;
        }
      } catch { /* Try the legacy method if access was denied. */ }
      if (!dialog.open) return;
      if (!ok) ok = legacyCopy();
      clearFeedback();
      if (ok) {
        copy.classList.add('done');
        icon.innerHTML = tick;
        notice.textContent = 'คัดลอกลิงก์แล้ว';
      } else {
        notice.textContent = 'กดค้างที่ลิงก์เพื่อคัดลอก';
      }
      notice.classList.add('active');
      feedbackTimer = setTimeout(clearFeedback,ok ? 2000 : 4200);
    });

    close.addEventListener('click',() => dialog.close());
    dialog.addEventListener('close',() => {
      host.removeAttribute('data-visible');
      clearFeedback();
    });
    let outside = false;
    const onBackdrop = event => {
      const r = dialog.getBoundingClientRect();
      return event.target === dialog && (event.clientX < r.left || event.clientX > r.right ||
        event.clientY < r.top || event.clientY > r.bottom);
    };
    dialog.addEventListener('pointerdown', e => { outside = onBackdrop(e); });
    dialog.addEventListener('click',e => {
      if (outside && onBackdrop(e)) dialog.close();
      outside = false;
    });
    if (matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches) {
      dialog.addEventListener('pointermove', e => {
        if (e.target === dialog) return;
        const r = dialog.getBoundingClientRect();
        dialog.style.setProperty('--mouse-x',(e.clientX-r.left)+'px');
        dialog.style.setProperty('--mouse-y',(e.clientY-r.top)+'px');
      });
    }
    document.querySelectorAll('[data-pgfox888-open]').forEach(trigger => {
      trigger.setAttribute('aria-haspopup','dialog');
      trigger.addEventListener('click',event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openPopup();
      });
    });
    if (auto) openTimer = setTimeout(openPopup,config.delay);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded',init,{once:true});
  } else {
    init();
  }
})();
