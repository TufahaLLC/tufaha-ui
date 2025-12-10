# Tufaha UI

A unified UI component library for React (web) and React Native (mobile) with a dual-registry system.

## Getting Started

This monorepo contains:

- **`packages/ui-web`** - Web components using Tailwind CSS
- **`packages/ui-native`** - React Native components using NativeWind
- **`apps/web-showcase`** - Web showcase app
- **`apps/mobile-showcase`** - React Native showcase app (Expo)
- **`apps/storybook`** - Storybook for both platforms
- **`apps/registry-worker`** - Cloudflare Workers registry server

### Development

```bash
pnpm install
pnpm dev
```

### Registry

- The `shadcn build` command is used to build the registry.
- Run `pnpm registry` to build both web and native registries.
- Registry items are served as static files under `public/r/[name].json`.
- All registry items are compatible with the `shadcn` CLI.

## Community Resources

See the [community resources](./COMMUNITY_RESOURCES.md) for community-maintained components, libraries, and templates.

## License

Licensed under the [MIT license](/LICENSE).

## Credits

- [react-native-reusables](https://reactnativereusables.com) for the inspiration and the template.