# Alishba Baloch — AI Developer Portfolio

A responsive, dark, technology-inspired personal portfolio built with **HTML, CSS, and vanilla JavaScript**. No package installation or build step is required.

## Run locally

1. Download or clone this repository.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension and select **Open with Live Server**.
4. Edit the files and refresh the browser to see your changes.

## Project structure

```
Alishba-Baloch-Portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── alishba-baloch-cv.txt
```

## Customize before publishing

- **Email:** Replace `your.email@example.com` in `index.html` and the `portfolioEmail` constant in `script.js`.
- **LinkedIn:** Add your real profile URL in the contact section of `index.html`.
- **Profile image:** The hero currently uses an original CSS illustration as a visual placeholder. To use a photograph, add your image under `assets/` and replace the hero illustration markup in `index.html`.
- **CV:** Replace `assets/alishba-baloch-cv.txt` with your final PDF CV and update the Download CV link in `index.html`.
- **Project repositories:** The project links currently point to your GitHub repositories page. Replace each with its individual repository URL when available.
- **Skills:** Edit the skill cards in `index.html`. No proficiency percentages have been assumed.
- **Achievements:** Add only real certificates, workshops, and accomplishments to the achievements section.

## Contact form

The form performs browser-side required-field, email, and minimum-length validation. Once you replace the email placeholder in `script.js`, submitting the form opens the visitor's default email application with a pre-filled message (mailto). It does **not** send messages directly from the website.

For direct submissions without opening an email app, connect a backend endpoint (for example, a Flask route) or a form service. Add server-side validation, spam protection, and safe handling of submitted data. Never put private API keys or email-service secrets in front-end JavaScript.

## Design and accessibility

- Responsive layouts for desktop, tablet, and mobile.
- Semantic sections, descriptive metadata, labelled form fields, and keyboard-accessible navigation.
- Scroll reveal effects use Intersection Observer and respect reduced-motion preferences.
- External font files load from Google Fonts; system fallbacks are provided.

## Publish

You can publish this static site with GitHub Pages:

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select `main` and the `/(root)` folder, then save.
5. Wait for GitHub Pages to publish the site and use the URL shown in the Pages settings.

---
Built for Alishba Baloch. Keep the content accurate and update it as your work grows.
