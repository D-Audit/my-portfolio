# Kayiranga Don Jesus — portfolio

Personal site of Kayiranga Don Jesus, blockchain engineer and smart contract
developer in Kigali, Rwanda.

Plain HTML, CSS and a little JavaScript. No framework, no build step, no dependencies.

## Run it locally

You need [Node.js](https://nodejs.org) (any recent version).

```sh
npm run dev
```

Then open <http://localhost:3000>. Use another port with `node scripts/serve.js 8080`.

You can also just double-click `index.html` to open it in a browser.

## Where things live

| File                    | What it is                                     |
| ----------------------- | ---------------------------------------------- |
| `index.html`            | All page content: bio, experience, projects     |
| `assets/css/style.css`  | Styles. Colors are variables at the top         |
| `assets/js/main.js`     | Theme toggle, copy buttons, certificate viewer  |
| `assets/img/`           | Mark, favicon, certificates, link-preview image |
| `scripts/make-mark.js`  | Regenerates the mark from the wallet address    |
| `resume.pdf`            | Downloadable resume                             |

## The mark

The pixel logo is generated from my EVM address: each hex digit fills one square of a
mirrored 7×7 grid. Run `node scripts/make-mark.js` to regenerate it.

The colors are ink (`#0b0c10`) and sun yellow (`#f2c14e`), a nod to the sun on Rwanda's flag.

To add a project, copy one `<li>` in the "More projects" list in `index.html`.

## Deploy

The folder is the site. On Vercel, import the repo and deploy — `vercel.json`
already tells it there is no build step. Netlify, GitHub Pages and Cloudflare
Pages work the same way: publish the repository root.

After you know the final domain, update the `canonical` and `og:image` URLs in
the `<head>` of `index.html` so link previews work.
