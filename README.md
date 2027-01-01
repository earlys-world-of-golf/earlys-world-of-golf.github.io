# Early's World Of Golf — branded Netlify update

This version retains the existing static golf tour website, with the supplied EARLY1981 logo and a retro dark palette.

## Update your existing Netlify site
1. Extract this ZIP into a new folder.
2. Make sure the folder you intend to deploy contains index.html, styles.css, app.js and the assets folder directly inside it.
3. Sign in to Netlify and open your existing Early's World Of Golf site.
4. Open its Deploys section and use the manual drag-and-drop deployment area to upload the extracted folder. Do not create a new site.
5. Keep the site's current access settings unchanged; do not choose Make public.
6. Open your existing site address and refresh the page to check the logo and colours.

No build command, dependency installation or paid service is needed for these static files. Keep the previous ZIP as a rollback copy.

## Prototype limitations
The existing leaderboard and event content are sample data. The demo admin stores changes only in the current browser (localStorage); it is not secure authentication or a shared database. The existing Discord button is a placeholder until an invite is supplied. Round conditions are illustrative and are not editable in the demo admin. External golf photos/fonts are retained from the original design and depend on network access.

Before sharing the site, replace sample records, connect a central database with restricted admin permissions, and confirm site access settings. No access settings are changed by this ZIP.
