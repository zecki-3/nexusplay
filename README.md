# NexusPlay

A static HTML/CSS/JavaScript gaming profile demo.

## Run locally
Open `index.html` in a browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a new **public** repository on GitHub, for example `nexusplay`.
2. Upload `index.html`, `profile.html`, and `storage.js` to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait for GitHub Pages to finish deploying. Your site URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/nexusplay/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Important notes
- This upload contained only `profile.html`. A small `storage.js` demo helper has been added so the profile can load and save profile edits in the current browser using local storage.
- Profile data is stored only in that browser. There is no server, database, real account system, or secure authentication.
- The original page referred to `dashboard.html`, `login.html`, and `password.html`, but those files were not included. The navigation has been adjusted to avoid links to missing pages; password management is marked as unavailable in this demo.
- Do not use real passwords or sensitive personal information in this demo.
