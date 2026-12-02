---
title: ProvenAI
description: 'Checks ship design documents against regulations: finds the values, flags each problem and shows the exact regulation page. Built for the Since AI 2026 hackathon (Meyer Turku challenge).'
category: hackathon
tags: ['Python', 'TypeScript', 'RAG', 'LLM', 'Ollama']
repo: https://github.com/reinoanipuro/ProvenAI
date: '2026-11'
featured: true
---

ProvenAI reads a ship design document, finds the values in it (door widths, ramp slopes,
rail heights ...) and checks each one against the regulations. It marks every problem in the
document and shows the exact regulation page that explains why.

Built for the Since AI 2026 hackathon, Meyer Turku challenge "Automated Class & Regulatory
Compliance Checking".

Design principle: Python makes every pass/fail decision; the AI only reads text and writes
summaries. A finding is only shown if its regulation quote really exists on the regulation
page. It uses a local LLM (Ollama) and a RAG search over the regulations.

Stack: Python backend (checker, RAG), TypeScript web app.

<!-- TODO (owner): add your own role in the team and the result of the hackathon. -->
