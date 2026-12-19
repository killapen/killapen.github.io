## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

Motion: animate only transform and opacity, always honor prefers-reduced-motion, no animation libraries without asking.

Contact form: endpoint comes from PUBLIC_FORMSPREE_ENDPOINT, no form library, keep the honeypot.

## Design palette

60% paper white, 30% ink black, 10% cornflower blue; blue is never used for small text; text on blue is ink.

Tokens:

- `--color-bg: #FFFFFF`
- `--color-surface: #FFFFFF`
- `--color-text: #050505`
- `--color-muted: #4B4B4B`
- `--color-primary: #548CFF`
- `--color-on-primary: #050505`
- `--color-accent: #E5EEFF`
- `--color-chip: #E5EEFF`
- `--color-border: #E1E1E1`
- `--color-focus: #050505`
