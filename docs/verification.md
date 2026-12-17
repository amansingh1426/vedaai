# Verification

On Node 22.18+, run `npm test` and `npm run build`. For each held-out question record expected and predicted answer IDs or null. Score a JSON array such as `[{"questionId":"paper1:q1","expected":"a1","predicted":null}]` with `node scripts/evaluate.mjs labels.json`. This measures mapping accuracy only. Next, measure OCR errors separately.

Run `docker build -t veda . && docker run --env-file .env.local -p 3000:3000 veda`. Demo capture pending — try two synthetic pages with reversed answer order.
