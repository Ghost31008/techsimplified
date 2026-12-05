# TechSimplified notes

## How to run

1. Fill in `KEYGEN_URL` and `KEYGEN_TOKEN` in `.env`.
2. Run `node server.js`.
3. Open `http://localhost:5500`.

The AI connects through the server-side `getKey()` function in `minddo-key.js`. The page receives only an answer or a safe error message. The model is `gpt-5.6-luna`.

## Vercel

Vercel uses the `/api/tech-help.js` Node function for the AI and serves the static page from the project root. The `vercel.json` file includes `BRIEF.md` and `NOTES.md` in that function so the AI instructions and model setting stay available online.

In Vercel Project Settings → Environment Variables, add these two names for the environments you use:

- `KEYGEN_URL`
- `KEYGEN_TOKEN`

No other Vercel setting is required. Do not upload `.env`; it is ignored by Git.

## MVP status

1. Budget picks — Works. Enter a budget, choose a use case, and click “Show my smartest picks.”
2. Plain-language compare — Works. Select the ↔ button on two products, then open Compare mode.
3. Type filters — Works. Use the type filter for PC, laptop, monitor, mouse, or headset.
4. Safe AI help — Works when the Node server is running and `.env` is filled. Ask a tech question in Tech Help; the button shows “Thinking…” while waiting.

Saves on this computer only for now.

## Checklist status

- Seller price link — Done. Product cards and details open the seller listing.
- Priorities — Done. Users can mark battery life, speed, or comfort.
- Cheaper similar option — Done. Product details show a lower-price close match when available.
- Pros and cons — Done. Each product detail view has a pros/cons chart.
- Spec questions — Done. Tech Help includes a “What does RAM mean?” prompt.
- Device follow-ups — Done. Product details can start a device-specific AI question.
- Saved shortlist — Done. Users can save products and view the saved shortlist.
- Price-check date — Done. Cards and details show when the sample price was checked.

## Maybe Later

- The user can open a link to the seller to check the real price.
- The user can mark what matters most, like battery or speed.
- The user can see a cheaper option with similar performance.
- The user can see the pros and cons of each pick.
- The user can ask the AI what a spec like RAM means.
- The user can ask follow-up questions about a picked device.
- The user can save devices to a shortlist to compare later.
- The user can see the date each price was last checked.

## Next

- Record a short demo showing the four MVP checks above.
- Replace sample catalog data with verified current listings when the project is ready for live data.
