# ITIC Academy Website + Student/Teacher Portal

Folder structure:

- `index.html`   - website (home, courses, admission, Student Portal)
- `css/`         - style.css (website design)
- `js/`          - app.js (website + portal logic), images.js (logo and images)
- `portal/`      - index.html (teacher portal, exam, certificates)

## GitHub par upload (GitHub Pages se free website)

1. github.com par login karein -> top right `+` -> **New repository**.
2. Repository name: `itic-website`, **Public** chunein, **Create repository**.
3. Naye repository mein **uploading an existing file** par click karein.
4. Is folder ke andar ki saari files aur folders (index.html, css, js, portal, .nojekyll) select karke browser mein drag-drop karein. **Commit changes** dabayein.
5. **Settings -> Pages -> Build and deployment**: Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)` -> **Save**.
6. 1-2 minute baad website yahan khulegi: `https://<aapka-username>.github.io/itic-website/`

## QR code ke liye
Teacher Login -> Certificates -> **Website link for QR** mein upar wala link daalein -> **Save Lines**.
Uske baad bane certificates ka QR scan karne par website par student ki jaankari khulegi.

## Dhyan rakhein
- Data (students, exam, results) abhi us browser mein save hota hai jisme portal chalaya jata hai. Doosre phone par student ko ye data tab dikhega jab Firebase jodi jayegi.
- Teacher portal ka default password `admin123` hai, Settings mein badal dein.
- Folder ko computer par double-click karke chalane se portal (iframe) kuch browsers mein nahi chalta. GitHub Pages ya kisi bhi hosting par ye theek chalta hai.
