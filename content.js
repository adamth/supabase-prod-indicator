(function () {
  'use strict';

  // Production = any supabase.com (we only inject on these URLs via manifest).
  // Local = localhost (this script won't run there; manifest matches supabase.com only).
  const isProduction = !/^https?:\/\/localhost(\b|:)/i.test(window.location.origin);

  if (!isProduction) return;

  const BANNER_BG = 'rgba(220, 38, 38, 0.95)';
  const BANNER_TEXT = '#fff';

  let bannerDismissedByUser = false;

  function applyProductionStyles() {
    const style = document.createElement('style');
    style.id = 'supabase-prod-indicator-styles';
    style.textContent = `
      /* Prod banner */
      .supabase-prod-indicator-banner {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        z-index: 2147483647;
        background: ${BANNER_BG};
        color: ${BANNER_TEXT};
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 14px;
        font-weight: 600;
        text-align: center;
        padding: 8px 16px;
        letter-spacing: 0.05em;
        box-shadow: 0 2px 8px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 12px;
      }
      .supabase-prod-indicator-banner-hide {
        background: rgba(255,255,255,0.2);
        border: 1px solid rgba(255,255,255,0.5);
        color: ${BANNER_TEXT};
        font-size: 12px;
        font-weight: 600;
        padding: 4px 10px;
        border-radius: 4px;
        cursor: pointer;
      }
      .supabase-prod-indicator-banner-hide:hover {
        background: rgba(255,255,255,0.3);
      }
    `;
    document.documentElement.appendChild(style);
  }

  function isProjectDashboardRoute() {
    const path = window.location.pathname;
    return path === '/dashboard/project' || path.startsWith('/dashboard/project/');
  }

  const BANNER_HEIGHT = '40px';

  function hideBannerForSession() {
    bannerDismissedByUser = true;
    removeBanner();
  }

  function addBanner() {
    if (bannerDismissedByUser) return;
    if (document.getElementById('supabase-prod-indicator-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'supabase-prod-indicator-banner';
    banner.className = 'supabase-prod-indicator-banner';
    banner.innerHTML = '⚠️ PRODUCTION — Supabase';
    const hideBtn = document.createElement('button');
    hideBtn.type = 'button';
    hideBtn.className = 'supabase-prod-indicator-banner-hide';
    hideBtn.textContent = 'Hide';
    hideBtn.addEventListener('click', hideBannerForSession);
    banner.appendChild(hideBtn);
    document.documentElement.prepend(banner);
    document.body.style.paddingTop = BANNER_HEIGHT;
  }

  function removeBanner() {
    const banner = document.getElementById('supabase-prod-indicator-banner');
    if (banner) banner.remove();
    document.body.style.paddingTop = '';
  }

  function syncBanner() {
    if (isProjectDashboardRoute() && !bannerDismissedByUser) {
      addBanner();
    } else {
      removeBanner();
    }
  }

  function init() {
    applyProductionStyles();
    syncBanner();
    // SPA navigations don't reload the page; re-check route when URL might have changed
    window.addEventListener('popstate', syncBanner);
    let lastPath = window.location.pathname;
    setInterval(function () {
      if (window.location.pathname !== lastPath) {
        lastPath = window.location.pathname;
        syncBanner();
      }
    }, 300);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
