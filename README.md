# Odai Ayyad - Portfolio

Personal portfolio of Odai Ayyad: AI and data science projects, quality assurance experience, and volunteering.

Live site: https://odaiayyad.github.io/Portfolio/

## Stack

Plain HTML, CSS and JavaScript. No framework and no build step.

## Structure

```
index.html            Page content
css/styles.css        All styles; theme colours are variables in :root
js/main.js            Project data, project cards and page interactions
assets/
  Odai_Ayyad_Resume.pdf
  favicon.svg
  location-map.webp
  icons/tech/         Technology and skill icons (see CREDITS.md)
  projects/photos/    Project card images
```

## Run locally

Open `index.html` in a browser.

## Common edits

- **Projects:** edit the `projectData` array in `js/main.js`. Add any new tag to `tagIcons` to give it an icon.
- **Skills and experience:** edit `index.html`. Icons are the SVG files in `assets/icons/tech/`.
- **Resume:** replace `assets/Odai_Ayyad_Resume.pdf`.
- **Colours:** change the variables at the top of `css/styles.css`.

## Deployment

GitHub Pages serves the `main` branch.
