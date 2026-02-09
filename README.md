# Supabase Prod Indicator

A Chrome extension that makes it obvious when you're on the **production** Supabase dashboard. A red banner at the top says "PRODUCTION — Supabase" so you don’t confuse it with your local Supabase dashboard.

## What it does

- **On a project page in production** (`/dashboard/project` or `/dashboard/project/...` on `*.supabase.com`):  
  - A red banner at the top says **"PRODUCTION — Supabase"** with a **Hide** button. The banner stays until you refresh; if you hide it, it stays hidden until you refresh.  
- **On other production routes** (e.g. `/dashboard/organizations`):  
  - No banner.  
- **On local** (e.g. `localhost`):  
  - The extension does nothing (it only runs on Supabase’s hosted domains), so your local dashboard looks unchanged.

## Setup (load unpacked in Chrome)

1. **Clone or download** this folder so you have:
   - `manifest.json`
   - `content.js`
   - (optional) `README.md`

2. **Open Chrome** and go to:
   ```
   chrome://extensions
   ```

3. **Turn on Developer mode** (toggle in the top-right of the Extensions page).

4. **Click "Load unpacked"** and choose the folder that contains `manifest.json` and `content.js` (e.g. `supabase-plugin`).

5. The extension should appear in your list. Keep it enabled.

6. Open a **project** on the Supabase dashboard (e.g. [https://supabase.com/dashboard](https://supabase.com/dashboard) and open a project, or go to a URL like `.../dashboard/project/your-project-id`). You should see the red "PRODUCTION — Supabase" banner at the top. Use **Hide** to dismiss it until you refresh.

## Changing the banner color

To use a different banner color, edit `content.js` and change these at the top of the script:

- `BANNER_BG` – banner background (e.g. `'rgba(234, 88, 12, 0.95)'` for orange).
- `BANNER_TEXT` – banner text color.

Save the file, then go to `chrome://extensions` and click the **reload** icon on this extension. Refresh the Supabase tab to see the new colors.

## Uninstall

1. Go to `chrome://extensions`.
2. Find **Supabase Prod Indicator** and click **Remove**.

## Tech

- **Manifest V3** (Chrome’s current extension format).
- **Content script** only runs on `https://*.supabase.com/*` and `https://supabase.com/*`; no permissions required.
- No data is sent anywhere; everything runs in your browser.
