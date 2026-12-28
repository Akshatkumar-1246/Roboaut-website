# RoboAut Website — editable static version

## Run locally
1. Extract this folder.
2. Open it in VS Code.
3. Install/use Live Server and open `index.html`.

## Change the logo once
Open `site-config.js`. Change `name` or `logoSymbol`. The shared navbar and footer on every page update automatically.

## Change navbar/footer once
Open `shared.js`. The `links` array controls all menu links. The footer is also created here, so you do not need to edit every HTML page.

## Change content and images
Edit `data.js`. Put photos in `resources/pors/`, `resources/events/` or `resources/sponsors/`. Use the image filename in `data.js` without the extension (JPG/JPEG/PNG/WEBP are supported).

## Sponsorship enquiries
- The `Become Sponsor` buttons open `sponsor-inquiry.html` and preselect the chosen package.
- Change the receiving email in `site-config.js` → `sponsorEmail`.
- The form uses FormSubmit (a third-party form relay), so the first submission normally triggers an email verification/activation message. Open that email and confirm it. After activation, submissions are forwarded to the configured email. Check spam/junk if you do not see the verification message.
- This static form does not store enquiries in a database. Do not ask users to submit passwords or sensitive personal data.

## Publish with GitHub + Vercel
Push the whole folder to your connected GitHub repository. Vercel automatically deploys each push to the production branch. Keep `index.html` in the project root.
