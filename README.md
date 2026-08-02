# Avinash Viswanathan — Portfolio

Premium personal portfolio built with Angular 19, TypeScript, SCSS, Angular Animations, RxJS, and Angular Material.

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Production build

```bash
npm run build
```

Output: `dist/portfolio/browser`

### Deploy on XAMPP (`http://localhost/portfolio/`)

```bash
npm run build:xampp
```

Then copy the contents of `dist/portfolio/browser` into a served folder (or replace the live files carefully). The included `.htaccess` supports Angular deep links under `/portfolio/`.

## Customize

- Content: `src/app/data/portfolio.data.ts`
- Theme tokens: `src/styles/_tokens.scss`
- Resume file: `public/Avinash_Viswanathan_Resume.txt` (replace with a PDF and update `PROFILE.resumePath`)
- GitHub button: set `PROFILE.github` in the data file
