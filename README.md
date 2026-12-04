# Odai Ayyad - Portfolio

Personal portfolio of Odai Ayyad: AI and data science projects, quality assurance experience, and volunteering.

Live site: https://odaiayyad.github.io/Portfolio/

## Stack

Plain HTML, CSS and JavaScript. No framework and no build step.

## Structure

```
index.html            The one-page portfolio
project.html          Detail page for a project: project.html?p=<id>
css/styles.css        All styles; theme colours are variables in :root
js/
  hero.js             Navigation, About text and the neural sphere
  dock.js             Floating dock, the navigation on computer screens
  skills.js, projects.js, experience.js, education.js, volunteering.js, contact.js
                      One file per section
  projects-data.js    Project content, shared by both pages
  project.js          Builds the project detail page
  hero-text.js        Typed slogan and the email copy icon
  background.js, name-labels.js, to-top.js, shared.js, main.js
assets/
  Odai_Ayyad_Resume.pdf
  favicon.svg
  certificates/       Certificate files linked from Education
  icons/tech/         Technology and skill icons (see CREDITS.md)
  projects/photos/    Project card images
```

## Run locally

Open `index.html` in a browser.

## Common edits

- **Projects:** edit `js/projects-data.js`. Add `link` for GitHub and `demo` for a live demo button.
- **Certificates:** put the file in `assets/certificates/` and add `[button text, link]` to `certs` in `js/education.js`.
- **Other sections:** edit the matching file in `js/`. Icons are the SVG files in `assets/icons/tech/`.
- **Resume:** replace `assets/Odai_Ayyad_Resume.pdf`.
- **Colours:** change the variables at the top of `css/styles.css`; the canvas colours are at the top of `js/hero.js`.

## Deployment

GitHub Pages serves the `main` branch.
