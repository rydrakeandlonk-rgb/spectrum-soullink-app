# Spectrum Pokémon Soul Link

Standalone Pokémon Platinum Soul Link application.

- Worker: `pokemon-soulink-app`
- Public app: `/app`
- Public OBS overlay: `/overlay`
- Public health check: `/health`
- Public read-only overlay data: `/api/pokemon/overlay`
- Admin editor API: `/api/admin/pokemon/state` (requires `Authorization: Bearer <SOULLINK_ADMIN_TOKEN>`)
- Shared database: `spectrum-control-center-db` via `CONTROL_DB`
- State: existing `pokemon_soul_link_state` row; this Worker does not run migrations.

## Security

The editor API is protected by the Worker secret `SOULLINK_ADMIN_TOKEN`. Never put this value in source code or commit it to the repository. The editor prompts for the token and keeps it only in the current browser tab's session storage. The OBS overlay remains public and read-only.

## Deployment

The GitHub Actions workflow deploys this Worker independently. Add these repository Actions secrets:

- `CLOUDFLARE_API_TOKEN` — Cloudflare API token with Workers Scripts edit and D1 access needed for the configured binding.
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare account ID.
- `SOULLINK_ADMIN_TOKEN` — a long random secret used to protect editing.

Generate a token locally, for example in PowerShell:

```powershell
[Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 } | ForEach-Object { [byte]$_ }))
```

Add the generated value as the `SOULLINK_ADMIN_TOKEN` Actions secret. Do not paste it into chat or commit it.

## Local development

```sh
npm install
npx wrangler dev
```
