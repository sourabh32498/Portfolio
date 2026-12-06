# Sourabh Karanjkar — Developer Portfolio

A responsive, single-page portfolio made with **HTML5, CSS3, and vanilla JavaScript**. It has no runtime frameworks, package installation, or paid dependencies.

## Run locally in VS Code

1. Open this `portfolio` folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. Right-click `index.html` and select **Open with Live Server**.
4. The site opens in your browser. The CV download and preview use a relative asset path and work from a local server as well as GitHub Pages.

You can also open `index.html` directly in a browser; a local server is recommended for consistent PDF preview behavior.

## Project structure

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── favicon.svg
│   ├── Sourabh_Karanjkar.pdf
│   └── certificates/
│       ├── generative-ai-cyber-security-professionals-2025-udemy.jpg
│       ├── full-stack-web-development-rb-tech.jpg
│       ├── mitu-powerbi-data-analyst.jpg
│       ├── robotics-engineering-guvi-hcl.jpg
│       ├── mastering-ethical-hacking-infosys.jpg
│       ├── networking-fundamentals-lementro.jpg
│       └── data-visualization-power-bi-great-learning.jpg
└── README.md
```

## Adding certificates

1. Copy the full-size image into `assets/certificates/`. Use a short lowercase filename with hyphens and keep the original certificate readable.
2. In `index.html`, copy one of the image-backed `<article class="surface-card cert-card cert-card-with-image reveal">` entries in the Certifications section.
3. Replace the image paths in the preview and **View Certificate** links with `./assets/certificates/your-file.jpg`. Keep both links pointed at the same image.
4. Update the certificate title, issuer, visible date, image `alt` text, and the link's `data-certificate-title` / `data-certificate-caption`. Only include details shown on the certificate.
5. Save and preview the page locally. Previews and buttons open the accessible lightbox; the image links still open the full-size file if JavaScript or dialog support is unavailable.

Course entries without an uploaded certificate can remain text-only. Images use lazy loading so certificates further down the page do not load until needed.

## CV accuracy notes

- The original three-page `Sourabh_Karanjkar.pdf` is kept in `assets/` and is the file used by the download and preview links.
- The CV says **“Bachelor of Business App (BCA)”**. Confirm the official degree title/expansion against the certificate before publication.
- The CV does not name employers for the Website Developer and Full Stack Developer roles, and the Website Developer and Full Stack date ranges overlap; the wording and dates are shown as supplied.
- The CV lists eight courses/certifications. Seven supplied certificate images are shown with their visible titles and details; MS-CIT and Android Application Development remain text-only because no certificate images were supplied for them.
- Project roles, completion statuses, and repository/demo URLs are missing from the CV. The portfolio only reuses links already present in the existing project; other details are marked as unspecified.
- No awards or formal achievements, profile photograph, or real project screenshots were supplied. The project card artwork is illustrative, and the profile uses initials until an approved photo is provided.
- SkyMeher Tech details come from the portfolio brief, not the CV.

## GitHub Pages deployment

The repository includes a GitHub Actions workflow at [`../.github/workflows/static.yml`](../.github/workflows/static.yml).

1. Commit and push the repository root, including both `.github/` and `portfolio/`, to the `main` branch.
2. On GitHub, open **Settings → Pages** for the repository.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Open the **Actions** tab and confirm that **Deploy Portfolio to Pages** completes successfully. The workflow publishes the `portfolio/` folder directly; no build or Node.js install is required.
5. Open the Pages URL shown in the deployment job. For this repository, the expected URL is `https://sourabh32498.github.io/Myportfolio/`.

The workflow can also be started manually from the Actions tab with **Run workflow**.
