---
title: Price tracker
description: 'Scrapes product prices from several Finnish stores, stores the history, draws charts and sends a Telegram alert when a price drops. Runs daily on GitHub Actions.'
category: personal
tags: ['Python', 'Web scraping', 'Playwright', 'pandas', 'GitHub Actions', 'pytest']
repo: https://github.com/reinoanipuro/python_price_tracker
images:
  - src: ../../assets/projects/price-tracker-latest.png
    alt: 'Bar chart of the latest iPhone price per store, from 799 to 949 euros'
  - src: ../../assets/projects/price-tracker-history.png
    alt: 'Line chart of iPhone price history by store from January to July 2026'
imageFit: contain
date: '2026-01'
featured: true
---

A small Python project that scrapes product prices from multiple stores (`requests` +
BeautifulSoup, with a Playwright fallback for JavaScript-heavy sites), saves the history to
`prices.csv`, generates charts with pandas and matplotlib, and sends a Telegram notification
when a price drops. A scheduled GitHub Actions workflow runs it daily and commits the results.
Has unit tests (pytest).
