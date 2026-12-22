# LoLSMP → Pingless migration — state & resume plan

_Last updated: 2026-12-17 (IST) by continuation session_

## What exists where

| Thing | Location / ID |
| --- | --- |
| Pingless account | `ayaanxdeath` (aab06b0f-852b-4c8e-9f88-c199322aa02f), Google login, dash.pingless.org |
| Pingless server "LoLSMP" | uuid `27edfc06-853f-4dee-91b2-09eec73d98d1`, India-01, `india-01.pingless.org:25964` |
| API key | `C:\Users\aagam\AternosAFK\pingless_apikey.txt` (works; lacks `settings.read` → renewal endpoints 403) |
| CLI helpers | `pingless_api.mjs` (list/pull/decompress/write/delete/power/log), `pf_deploy.mjs` (upload via curl + verify), `audit_world.mjs` (local vs remote diff) |
| Canonical local server copy | `C:\Users\aagam\LoLSMP` (world live/ahead of remote; local server often running → files locked) |
| Deploy archive + parts | `C:\Users\aagam\AppData\Local\Temp\opencode\lolsmp_deploy.tar.gz` (981MB) + `deploy_parts\part_00..31.tar.gz` (762MB) |
| Small fix archives (built, upload unverified) | `deploy_parts\fix_region.tar.gz` = `world/region/r.19.19.mca` (2.2MB); `deploy_parts\fix_more.tar.gz` = `world/entities/r.3.3.mca` (9KB) + `world/data/map_6/7/8.dat` |
| Source host (old) | mc.sh / www.mcserverhost.com "LoL Smp Reunited" uuid `ac585d65-251c-46b5-9695-03ebdee6fd67` (still exists, 4.1GB) |

## Current blocker (as of 2026-12-17)

- Pingless server **suspended: lease expired** 2026-12-16 19:12 UTC. Notification says files are safe.
- Renewal costs **500 credits**. Wallet: **192**. Daily claim +150 available (claim in Pingless Discord via `!daily`).
- All file/power APIs return 409 while suspended.

## Path to unblock (user actions)

1. Claim daily: Pingless Discord → `!daily` (+150 → 342).
2. Open <https://dash.pingless.org/account/afk> and leave it open ~2.5–3 h (≈1 credit/min; ~160 more credits needed).
   - Do NOT script/automate the AFK page — Pingless ToS suspends + forfeits for that.
3. Dashboard → LoLSMP → **Renew (500 credits)**.
4. Ping me to resume — remaining steps below.

## Remaining work after renewal (agent)

1. `node pf_deploy.mjs list /` — confirm root state (parts can be deleted: `part_*.tar.gz` + `.upload-part` leftovers).
2. Upload + decompress the two fix archives (fix_region, fix_more) if still missing.
3. Stop local `C:\Users\aagam\LoLSMP` server (java PID may change; it runs `server.jar nogui` from AternosAFK java25), then re-run `node audit_world.mjs` and sync any size-mismatched world files (local is newer).
4. Start remote: `node pingless_api.mjs power start`, watch `waitstate running` + `log`, verify world loads, `server.properties.pingless` values are applied.
5. Point players to `india-01.pingless.org:25964`; keep the mc.sh server as fallback until verified.
6. Optional cleanup: delete `part_*.tar.gz*` on remote root to free disk (10GB limit).

## Notes

- Local AFK bot farm (AternosAFK `afk.js`, state.json, bots AyaanXBot1-4) keeps the LOCAL server awake; unrelated to Pingless credits.
- mc.sh tokens: `C:\Users\aagam\AppData\Local\Temp\opencode\mcsh_tokens.json` + `panel_api.mjs` (refresh flow included).
- The `browser` tool namespace was removed after restarts; all panel work now goes through the REST API with the API key.
