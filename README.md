<a href="https://cost-manager-g5st.onrender.com"><img src="docs/banner.svg" width="100%" alt="Cost Manager: see where your money went"></a>

# Cost Manager

A website for tracking expenses. You add what you spent, and see where the money went.

Our final project in the Front-End Development course at HIT.

**Try it here: https://cost-manager-g5st.onrender.com**

![Monthly report](docs/report.png)

## What you can do

- Add a cost with a sum, currency, category and description
- Edit or delete a cost if you made a mistake
- See a report for any month
- See a pie chart by category and a bar chart for the whole year
- View everything in USD, ILS, GBP or EURO
- Use your own URL for the exchange rates
- Switch to dark mode

| By category | By month |
| --- | --- |
| ![Pie chart](docs/by-category.png) | ![Bar chart](docs/by-month.png) |

## Running it on your computer

You need [Node.js](https://nodejs.org).

```
npm install
npm run dev
```

Then open the address that shows up in the terminal.

## How it works

There is no database on a server. The costs are saved in the browser (localStorage), each one in its original currency, and converted only when you look at a report or a chart. The exchange rates come from [`rates.json`](public/rates.json).

All the saving and reading is done in `db.js`, and there are two versions of it:

- [`src/lib/db.js`](src/lib/db.js) is the one the site uses
- [`vanilla/db.js`](vanilla/db.js) works with a regular script tag, and [`vanilla/test.html`](vanilla/test.html) is a small page that tests it

Built with React, MUI and Vite.

We split the work into tasks on our [Trello board](https://trello.com/b/2hCMaTnB/cost-manager).

## Ideas for later

- Export a monthly report to CSV
- Set a monthly budget and get a warning when you go over it
- Add costs that repeat every month

## Made by

Noya Adivi ([@NoyaAdivi](https://github.com/NoyaAdivi)) and Amir Macktin ([@AmirMacktin](https://github.com/AmirMacktin))
