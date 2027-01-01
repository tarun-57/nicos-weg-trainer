# Nicos Weg trainer

German revision that follows the chapters of DW's Nicos Weg A1 and A2 and builds up to the adult Goethe-Zertifikat A2. Plain HTML, CSS and JavaScript: no build step.

- **Learn:** one study page per chapter with words, genders, verb forms, rules, gotchas and memory hooks.
- **Review:** spaced repetition. Every mistake is diagnosed, explained and linked to its rule.
- **Levels:** speaking, writing and exam tasks open as chapters are finished.
- **Progress:** weak spots and hardest words with the likely cause.

## Set-up
1. Run `supabase/schema.sql` once in the SQL editor of the Supabase project in `js/config.js`. Row-level security keeps each account to its own row; the key in that file is the public one.
2. Serve the folder with GitHub Pages.

## Code map
`data/` content (append words at the end of a chapter, never insert: saved progress and audio use positions), `js/coach.js` diagnosis and weak spots, `js/sentences.js` whole-sentence writing and its marking, `js/steps.js` levels and text checks, `js/ready.js` readiness per level and the on-track check, `js/cloud.js` sign-in and sync, `tools/` voice recording.

## Credits
Original study content, not connected with DW or the Goethe-Institut. Voices: computer-generated with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) by Supertone (OpenRAIL-M).
