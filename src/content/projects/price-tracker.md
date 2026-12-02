---
title: Price tracker
description: 'Scrapes product prices from several Finnish stores, stores the history, draws charts and sends a Telegram alert when a price drops. Runs daily on GitHub Actions. I created this for myself only'
category: personal
tags:
  ['Python', 'Web scraping', 'Playwright', 'pandas', 'GitHub Actions', 'pytest', 'Data Engineering']
repo: https://github.com/reinoanipuro/python_price_tracker
date: '2026-01'
featured: true
---

A small Python project that scrapes product prices from multiple stores (`requests` +
BeautifulSoup, with a Playwright fallback for JavaScript-heavy sites), saves the history to
`prices.csv`, generates charts with pandas and matplotlib, and sends a Telegram notification
when a price drops. A scheduled GitHub Actions workflow runs it daily and commits the results.
Has unit tests (pytest).
