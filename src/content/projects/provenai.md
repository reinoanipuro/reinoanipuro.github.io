---
title: ProvenAI
description: 'Checks ship design documents against regulations: finds the values, flags each problem and shows the exact regulation page. Built for the Since AI 2026 hackathon (Meyer Turku challenge).'
category: hackathon
tags: ['Python', 'TypeScript', 'React', 'FastAPI', 'RAG', 'LLM', 'Ollama', 'AI', 'Teamwork']
repo: https://github.com/reinoanipuro/ProvenAI
video: https://www.youtube.com/watch?v=fnAIVFqQXEs
images:
  - src: ../../assets/projects/provenai-upload.png
    alt: 'ProvenAI start page "Check a ship design": a drop zone for the design document (PDF, DOCX, TXT, MD or CSV) above three steps: 1 Read, 2 Check, 3 Act'
  - src: ../../assets/projects/provenai-result.png
    alt: 'ProvenAI result page: a design document with a highlighted door width of 760 mm next to a fix note saying it is 55 mm below the 815 mm minimum in ADA 404.2.3'
  - src: ../../assets/projects/provenai-regulation-page.png
    alt: 'The regulation page ADA 404.2.3 Clear Width with the sentence requiring a clear door width of 815 mm highlighted'
imageFit: contain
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

Stack: Python backend (FastAPI, ChromaDB + BM25 retrieval, local Mistral model via Ollama) and a React + TypeScript web app (Vite, Tailwind).

Team: three people. I was the main developer, together with one other developer, and a third
team member covered the non-technical side.

<!-- TODO (owner): add the hackathon result (placement/feedback) and which parts you built yourself. -->
