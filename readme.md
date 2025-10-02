# **Riad Ahmed Anonto's Academic Portfolio Website**

## [Demo 🔗](https://nextjs-academic-theme.vercel.app/)

> A personal academic portfolio website for **Riad Ahmed Anonto**, built with **Tailwind CSS** and **Next.js**. Focused on **performance**, **accessibility (a11y)**, and **privacy** 🚀.

---

## Highlights

* **Built with**:

  * [Next.js](https://nextjs.org/) – recommended for **Vercel** hosting (free tier available).
  * Written in [TypeScript](https://nextjs.org/docs/pages/building-your-application/configuring/typescript) [![XO code style](https://img.shields.io/badge/code_style-XO-5ed9c7.svg)](https://github.com/xojs/xo).
  * [Tailwind CSS](https://tailwindcss.com/).

* **Features**:

  * **Easy Customization**: Edit the data in `components/data/*.json` without modifying the codebase.
  * **Fully Accessible**: Follows [WAI-ARIA guidelines](https://developer.mozilla.org/en-US/docs/Learn/Accessibility/WAI-ARIA_basics).
  * **Fully Responsive**: Looks great on all devices with the latest CSS features.
  * **SEO Optimized**: The site is optimized for better search engine ranking.
  * **Traffic Analytics**: Integrated with Google Analytics for tracking user traffic.

---

## Contents

This portfolio website includes the following sections:

* **About**: Details about **Riad Ahmed Anonto**, including academic background, research interests, and personal experiences.
* **Research Experience**: A detailed overview of research works, including ongoing and completed projects, with supervisors, descriptions, and links to relevant papers.
* **Publications**: List of **Riad's** research papers and publications with links to the respective papers.
* **Projects**: An overview of the key technical and academic projects, including links to the project repositories.
* **Achievements & Awards**: A collection of awards, scholarships, and recognitions that **Riad** has received.
* **Skills**: A showcase of **Riad's** technical and academic skills, including programming languages, tools, frameworks, and libraries.
* **Leadership**: Details about **Riad's** leadership roles in student organizations and activities.

---

## Development

### Install Node and NPM using NVM

1. **Install NVM** (Node Version Manager):

   * For **MacOS**: `brew install nvm`
   * For **other OS**: [Install using script](https://github.com/nvm-sh/nvm?tab=readme-ov-file#installing-and-updating).

2. **Install Node.js v20** (or desired version):

   ```bash
   nvm install 20
   ```

   This will install **Node.js v20**, which includes **npm**.

---

### Running Locally

1. **Clone the repository** and navigate into the project directory:

   ```bash
   cd RiadAhmedAnontoAcademicPortfolio/
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Run in development mode**:

   ```bash
   npm run dev
   ```

4. **Build for production**:

   ```bash
   npm run build
   ```

---

### Customize Your Info

Edit the following files to update your personal information:

* `components/data/personalInfo.json`
* `components/data/publications.json`
* `components/data/projects.json`
* `components/data/teaching.json`
* `.env` (for environment variables)
* `public/cv.pdf`

---

### Deploying on Vercel

**Option 1**: Deploy via the [Vercel CLI](https://vercel.com/docs/cli).

1. Install the Vercel CLI globally:

   ```bash
   npm i -g vercel
   ```

2. **Preview** deployment:

   ```bash
   vercel
   ```

3. **Production** deployment:

   ```bash
   vercel --prod
   ```

**Option 2**: Push to your GitHub repository and [connect it to Vercel](https://vercel.com/docs/deployments/git#deploying-a-git-repository). This will enable **CI/CD**, where every commit pushed to GitHub will automatically deploy to Vercel.

Once successfully deployed, the site will be live at `yourwebname.vercel.app`. To use your custom domain, configure it on Vercel [here](https://vercel.com/docs/projects/domains/add-a-domain#verify-domain-access).

---

### Optional: Connect Google Analytics for Traffic Tracking

1. Create a Google Analytics account at [Google Analytics](https://analytics.google.com/analytics/academy/course/6).
2. Add your **Tracking ID** (e.g., `G-38LNZ3XXXX`) to the `.env` file.

---

## Acknowledgments

* Inspired by [https://kepinski.ch/](https://github.com/xxczaki/site).

---

### License

This project is licensed under the [WTFPL](http://www.wtfpl.net/).
