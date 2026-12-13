# Vijaya Baskar P · Portfolio

The public site uses Next.js and builds the homepage from [content/portfolio.json](content/portfolio.json).

## Edit the portfolio

Change the text and links in [content/portfolio.json](content/portfolio.json). The project list follows the order of the entries. Copy an existing entry to add a project. Leave either link empty to hide it. The details array holds optional case study paragraphs.

The résumé button downloads [public/resume.pdf](public/resume.pdf). This file includes a phone number and will be public when you share the repository or deploy the site. To remove the download, clear the resume field in the profile and remove the PDF from public before committing.

## Run locally

Use Node.js 22 with npm.

```sh
npm ci
npm run dev
```

Open [the portfolio](http://127.0.0.1:3000). Run `npm run build` for a production build. Run `npm run test:browser` after building to check the production site using Chrome.

## Publish

Push the project to GitHub, then import the repository into Vercel with the default Next.js settings. No environment variables are required. Commit future content edits to the production branch to update the site.
"# porfolio" 
