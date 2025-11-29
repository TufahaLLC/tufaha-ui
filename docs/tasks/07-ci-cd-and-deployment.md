# Task: CI/CD and Deployment

## Status
- [ ] Deployment Command <!-- id: 0 -->
- [ ] CI/CD Integration (`.github/workflows/ci.yml`) <!-- id: 1 -->

## Details

### 10.1 Deployment Command
We configured a `deploy` pipeline in `turbo.json` that ensures `build` and `registry:build` run first.

```bash
pnpm deploy
```

This will:
1.  Build the registry JSONs (cached if possible).
2.  Build Storybook (cached if possible).
3.  Run `wrangler deploy` for both workers in parallel.

### 11.1 CI/CD Integration
Create `.github/workflows/ci.yml`:
```yaml
name: CI
on: [push]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 2
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
      - run: pnpm install
      - name: Build and Deploy
        run: pnpm build
        env:
          TURBO_TOKEN: ${{ secrets.TURBO_TOKEN }}
          TURBO_TEAM: ${{ secrets.TURBO_TEAM }}
```
