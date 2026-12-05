# TechSimplified

TechSimplified is a beginner-friendly prototype for finding electronics that fit a real budget. It includes:

- Budget-first recommendations with a guardrail toggle
- Brand filtering for ASUS, MSI, Alienware, Acer, Lenovo, and HP
- A simple use-case quiz: light, moderate, or hardcore gaming
- Search by product or simplified specs
- Category filters for PC, laptop, monitor, mouse, and headset
- Image-backed product cards and prebuilt desktop recommendations
- Four additional catalog models per category for ASUS, MSI, Alienware, Acer, Lenovo, and HP
- Set Builder and Compare mode entry points
- A plain-English GPU guide

## Run it

Fill in `KEYGEN_URL` and `KEYGEN_TOKEN` in `.env`, then run `node server.js` and open `http://localhost:5500`. The server keeps the MindDo/OpenAI key off the page. Opening `index.html` directly still shows the catalog, but the AI helper needs the Node server running.

## Research note

The sample catalog is a front-end demo, not a live product feed. Product prices, availability, and exact configurations change. Product names and example specs were shaped around Best Buy listings and manufacturer product lines; seller links currently open Best Buy search pages so a future data layer can replace them with verified live offers.
