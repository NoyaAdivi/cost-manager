<a href="https://cost-manager-g5st.onrender.com"><img src="docs/banner.svg" width="100%" alt="Cost Manager"></a>

A small website for keeping track of expenses. We built it as our final project in the Front-End Development course at HIT.

<a href="https://cost-manager-g5st.onrender.com"><img src="docs/open-site.svg" alt="Open the site" height="44"></a>

![Monthly report](docs/report.png)

## What you can do

- Add, edit and delete costs
- See a report for each month
- See a pie chart by category and a bar chart of the year
- Choose a currency: USD, ILS, GBP or EURO
- Change the URL of the exchange rates in the settings
- Use dark mode

| By category | By month |
| --- | --- |
| ![Pie chart](docs/by-category.png) | ![Bar chart](docs/by-month.png) |

## Running it on your computer

You need [Node.js](https://nodejs.org).

```
npm install
npm run dev
```

Then open the link from the terminal.

## How it works

The costs are saved in the browser with localStorage, so there is no server. Each cost stays in the currency you entered, and we convert it only for the report and the charts. The default rates are in [`rates.json`](public/rates.json).

There are two versions of `db.js`:

- [`src/lib/db.js`](src/lib/db.js) is used by the site
- [`vanilla/db.js`](vanilla/db.js) works with a regular script tag, you can check it with [`vanilla/test.html`](vanilla/test.html)

We used React, MUI and Vite, and split the tasks on [Trello](https://trello.com/b/2hCMaTnB/cost-manager).

## Made by

Noya Adivi ([@NoyaAdivi](https://github.com/NoyaAdivi)) and Amir Macktin ([@AmirMacktin](https://github.com/AmirMacktin))
