# Aadarsh Jha Portfolio

Personal developer portfolio for [Aadarsh Jha](https://github.com/sudo-aadarsh), live at [sudo-aadarsh.netlify.app](https://sudo-aadarsh.netlify.app/).

Built with React 19, Vite, Tailwind CSS 4, and Framer Motion using an olive sage (`#EDEED7`) palette.

## What is inside

* **Projects showcase** that syncs repositories from the GitHub API with client side caching and a local fallback list when offline or rate limited.
* **Interactive code snippet** card with syntax highlighting.
* **About and skills** section covering systems programming, web tooling, and Linux.
* **Contact form** wired to Formspree with validation and submission feedback.

## Stack

| Area | Tools |
| :--- | :--- |
| UI | React 19, Tailwind CSS 4 |
| Build | Vite 8, PostCSS |
| Motion | Framer Motion 12 |
| Icons | React Icons, Lucide React |
| Linting | ESLint 10 |

## Running locally

Requires Node.js 18 or newer and npm.

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/sudo-aadarsh/project-1-Portfolio-.git
cd project-1-Portfolio-
npm install
```

2. Optional: copy `.env.example` to `.env` and add your Formspree form ID:

```env
VITE_FORMSPREE_ID=your_formspree_id_here
```

3. Start the dev server at `http://localhost:3000`:

```bash
npm run dev
```

4. Build and preview for production:

```bash
npm run build
npm run preview
```

## Project structure

```text
public/                 Static assets (icons, resume, profile photo)
src/
  assets/               Images and graphics
  components/
    Navbar.jsx          Floating navigation bar
    Hero.jsx            Landing section and resume links
    CodeSnippet.jsx     Syntax highlighted code card
    About.jsx           Bio and skills grid
    Projects.jsx        Project cards with GitHub sync and fallback data
    Contact.jsx         Formspree contact form and social links
  App.jsx               Page layout
  index.css             Theme tokens and global styles
  main.jsx              Entry point
eslint.config.js        ESLint flat config
vite.config.js          Vite config
package.json            Scripts and dependencies
```

## License

[MIT](LICENSE)
