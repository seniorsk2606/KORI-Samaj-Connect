# Kori Samaj India — GitHub Pages

## Files (sabko ek hi repo / folder me rakho)
- `index.html` — main app (sab functions isi me hain)
- `manifest.json` — PWA manifest (installable app)
- `sw.js` — service worker (offline + fast load, PIN API hamesha fresh)
- `icon-192.png` / `icon-512.png` — app icons

## Upload
GitHub → Repo → Add file → Upload files → ye 5 files select karo → Commit changes

## GitHub Pages ON karna
Repo → Settings → Pages → Branch: `main` → Folder: `/ (root)` → Save
Phir link milega: https://<username>.github.io/<repo>/

## Test (khulte hi)
- Neeche `Self-Test: ✅ ALL PASS` dikhna chahiye
- Hard refresh: mobile Chrome me 3-dot → Reload / private tab me kholo (purani cached file na khule)
- Pay & Upgrade → 1 tap me Free → Premium, koi payment nahi
- Home PIN `492001` → Chhattisgarh / Raipur auto-fill

## Note
Internet hone par Tailwind / Lucide / Fonts CDN se aayenge. Offline me bhi app khulega (cached shell), PIN lookup ke liye net chahiye — warna fallback PIN map kaam karega.
