# AyaanXBot — LoLSMP Bot Control

Minecraft AFK/grind bots (mineflayer) jo GitHub Actions par chalte hain. Ab sab kuch ek web dashboard se control hota hai.

## 🌐 Bot Control Dashboard (GitHub Pages)

**Live site:** https://aagamer121314-svg.github.io/AternosAFK/

- Har bot ki profile: **Bot ID**, naam, kaam, duties, location aur live status.
- Har card par **Start / Stop** — click karte hi GitHub par run khud dispatch/cancel hota hai (24/7 auto-continue, 340 min shifts).
- **Start Normal Routine** — main (featured) bots ek click me start.
- **＋ Add Bot** — form bharo, `bots/<id>.json` + `docs/bots.json` GitHub `main` par khud commit ho jate hain.
- **Remove Bot** — card se remove karo; active ho to pehle Stop dispatch hota hai, phir GitHub se profile files delete hote hain.
- Public profiles/status bina login dikhte hain. Control ke liye page par **GitHub Connect** karo:
  - Fine-grained token: repo access sirf `AternosAFK`, permissions **Actions: Read and write** + **Contents: Read and write**.
  - Classic token: `repo` + `workflow` scopes.
  - Token sirf browser ke `localStorage` me rehta hai; kahin server par save nahi hota.

Dashboard files:
- `docs/index.html` — UI (GitHub Pages source `/docs`)
- `docs/bots.json` — profiles ki merged copy (generated)
- `bots/*.json` — har bot ki profile + script + slot
- `.github/workflows/bots.yml` — start / stop / guard / auto-continue workflow
- `scripts/build-bots-json.js` — `bots/*.json` → `docs/bots.json`
- `scripts/profile-to-env.js` — workflow ke liye profile resolver

Dashboard se add/remove karne par GitHub files khud update hoti hain. Locally edit karo to:
```bash
node scripts/build-bots-json.js
```
phir `bots/` + `docs/bots.json` commit/push kar do.

## Bots

| Profile | Naam | Kaam |
|---|---|---|
| `xpfarmer` | XpFarmer | XP farm par permanent AFK + self-defence |
| `xpfarmer2` | XpFarmer2 | Doosra XP farmer / backup duty |
| `ayaanxbot1` | AyaanXBot1 | Main bot — chat, mine/wood/mob grind, explore |
| `ayaanxbot2` | AyaanXBot2 | Backup grind bot (slot 2) |
| `ayaanxbot3` | AyaanXBot3 | Backup grind bot (slot 3) |
| `ayaanxbot4` | AyaanXBot4 | Backup grind bot (slot 4) |

Server: `lolsmpreunited.mcsh.gg:25565` (Paper 1.21.11, offline mode).

## GitHub Actions workflow

`.github/workflows/bots.yml` manual dispatch inputs:
- `profile` — koi bhi `bots/<id>.json` id (dashboard se add kiye naye bots bhi)
- `action` — `start` ya `stop`
- `max_minutes` — default `340` (job timeout 355 min)

`start` ek clean exit ke baad agla shift khud queue karta hai, jab tak `stop` na kiya jaye. `stop` active run(s) cancel karta hai.

## Purana local panel (optional)

`node web.js` local single-bot panel chalata hai (`http://127.0.0.1:8090`) — purane local `afk.js` workflow ke liye. Cloud/GitHub control ke liye iski zarurat nahi.

## Notes

- `GEMINI_API_KEY` repository secret optional hai — chat AI ke liye. Bina key bot rule-based reply karta hai.
- GitHub Actions ko 24/7 game bot ke liye use karna GitHub ke intended CI/CD use se hat sakta hai. Long-term ke liye VPS better hai.
- Repo public hone ki wajah se Actions standard minutes free/unlimited hain.
