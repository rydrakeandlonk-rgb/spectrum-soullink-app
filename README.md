# Spectrum Pokémon Soul Link

Standalone Pokémon Platinum Soul Link application for Spectrum Control Center.

- Worker: `pokemon-soulink-app`
- Shared database: `spectrum-control-center-db` via `CONTROL_DB`
- State: one versioned JSON row in `pokemon_soul_link_state`
- Public overlay: `/overlay` and read-only `/api/overlay`
- Editor API: `/api/state`, protected by the Control Center service proxy token.

## Local development

```sh
npm install
npx wrangler dev
```

Configure the Worker secret `SOULLINK_INTERNAL_TOKEN` to match the Control Center's secret before enabling editor API access. Do not expose this token to browsers.

The state table is provisioned by Control Center migration `0037_pokemon_soul_link_state.sql`; this Worker intentionally does not run migrations.
