# Spectrum Pokémon Soul Link

Standalone Pokémon Platinum Soul Link application for Spectrum Control Center.

- Worker: `pokemon-soulink-app`
- Shared database: `spectrum-control-center-db` via `CONTROL_DB`
- State: one versioned JSON row in `pokemon_soul_link_state`
- Public overlay: `/overlay` and read-only `/api/overlay`
- Editor API: `/api/admin/pokemon/state`, reachable only through the private Control Center Service Binding.

## Local development

```sh
npm install
npx wrangler dev
```

The Worker has `workers_dev` disabled. Its editor API is only reachable through the Control Center Service Binding, where Control Center authenticates the signed-in administrator and forwards the verified user ID. The public overlay is exposed through Control Center read-only routes.

The state table is provisioned by Control Center migration `0037_pokemon_soul_link_state.sql`; this Worker intentionally does not run migrations.
