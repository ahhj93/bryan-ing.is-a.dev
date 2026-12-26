# bryan-ing.is-a.dev

My personal portfolio: who I am, my CV and my projects.

[![Bryan-Sowanna Ing, Engineering Student @ ENSEA](assets/images/og-image.jpg)](https://bryan-ing.is-a.dev)

**[Visit the website](https://bryan-ing.is-a.dev)** · [CV](https://bryan-ing.is-a.dev/#cv) · [Projects](https://bryan-ing.is-a.dev/#portfolio) · [Photos](https://bryan-ing.is-a.dev/#photos)

## Tech

Plain HTML, CSS and JavaScript, with no framework and no build step. Fonts and icons are included in the repository, so the site makes no third-party requests.

## Run locally

```bash
git clone https://github.com/ahhj93/bryan-ing.is-a.dev.git
cd bryan-ing.is-a.dev
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Structure

| Path | Content |
| --- | --- |
| `index.html` | All the content: About Me, CV, Portfolio and Photos |
| `assets/css/style.css` | Styles |
| `assets/js/script.js` | Navigation, project filter, photo viewer and animations |
| `assets/images/` | Images, with project previews in `projects/` and photos in `photos/` |
| `assets/files/` | CV and certificates (PDF, PNG) |
| `assets/fonts/` | Poppins font files |

## Update the content

**CV:** replace `assets/files/CV-Bryan-Sowanna.pdf`, keeping the same name, then update the CV section of `index.html` to match.

**Internship:** the start date appears three times in `index.html`: in the `description` and `og:description` tags, and in the About Me section.

**Projects:** add a 1280×640 WebP image to `assets/images/projects/`, then copy an existing `project-item` block in `index.html`. Its `data-category` must be `applications` or `web development`, otherwise the project only shows up under "All".

**Photos:** add two WebP files to `assets/images/photos/`, about 2000 px wide for the viewer (`name.webp`) and 1000 px wide for the grid (`name-thumb.webp`). Then copy an existing `photo-item` block in `index.html` and fill in the camera, the lens and `data-settings`.

## Deployment

Every push to `master` deploys the site to GitHub Pages with [GitHub Actions](.github/workflows/static.yml). The domain name comes from [is-a.dev](https://is-a.dev).

## Credits

- Original template: [vCard Personal Portfolio](https://github.com/codewithsadee/vcard-personal-portfolio) by codewithsadee
- Icons: [Ionicons](https://ionic.io/ionicons) (MIT)
- Font: [Poppins](https://github.com/itfoundry/Poppins) ([SIL Open Font License](assets/fonts/OFL.txt))

## License

The code is released under the [MIT License](LICENSE). The photos in `assets/images/photos/` are not covered by it: © Bryan-Sowanna Ing, all rights reserved.
