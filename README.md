# Portfolio + CV website

A responsive, single-page portfolio and CV website. The portfolio and CV flow vertically as one continuous page.

## Files
- `index.html` — page content and structure
- `style.css` — layout, colors, responsive design, and print styles
- `script.js` — mobile navigation and CV print/save-to-PDF action
- `projects/` — four separate project case-study pages, with shared project-page CSS and JavaScript

## Run it
1. Extract the ZIP file.
2. Open the `portfolio_cv_website` folder in VS Code.
3. Open `index.html` in your browser. Select any project in Recent Work to open its own case-study page, or use the VS Code Live Server extension.

No build tools or external JavaScript libraries are required. Google Fonts are loaded from the web; the site falls back to system fonts if you are offline.

## Customize it
Search in `index.html` for `Alex Morgan`, `hello@example.com`, the sample work history, education, skills, and project names. Replace these with your own details.
The portrait areas are CSS placeholders, not real photos. To use your own photo, replace the `.portrait-placeholder` and `.resume-avatar` elements with `<img>` elements and add your image file to this folder.

The CV's **PRINT / SAVE CV** link opens the browser print dialog. Select **Save as PDF**.
