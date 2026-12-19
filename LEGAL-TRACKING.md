# Legal Follow-Up Tracking

This document tracks pending legal items for A2A Forge web properties.

## Sites Covered

- **Org site**: `https://a2a-forge.github.io/` (source: `a2a-forge.github.io/`)
- **SDK docs**: `https://a2a-forge.github.io/php-sdk/` (source: `a2a-forge/docs/`, generated to `a2a-forge/site/`)

## Completed

| Item | Org Site | SDK Docs | Notes |
|------|----------|----------|-------|
| Impressum page created | ✅ `impressum.html` | ✅ `docs/impressum.md` | German TMG §5 compliant |
| Impressum link in footer/nav | ✅ footer nav | ✅ zensical.toml nav | Docs nav: `Legal = "impressum.md"` |
| Privacy audit performed | ✅ | ✅ | See audit findings below |

## Privacy Audit Findings

| Item | Org Site | SDK Docs |
|------|----------|----------|
| External fonts | None | Google Fonts (Inter, JetBrains Mono) |
| Analytics/tracking | None | None |
| Cookies | None | None |
| localStorage | None | Search scope tracking (`__md_get`/`__md_set`) |
| Embedded 3rd-party | None | Font Awesome (embedded SVG, self-contained) |
| External services | GitHub Pages | GitHub Pages |
| Existing privacy page | None | None |

## Pending / Open Items

1. **Google Fonts on SDK docs** — The generated docs site loads `fonts.googleapis.com` and `fonts.gstatic.com`. Consider self-hosting fonts or adding a privacy notice. Decision pending.

2. **Privacy policy page** — No dedicated Datenschutzerklärung exists for either site. The Impressum contains a brief Datenschutz section but not a full privacy policy. Decision pending on whether a full privacy policy is required (no personal data is collected beyond optional contact form use).

3. **Contact details placeholders** — `[TODO: contact-email]` and `[TODO: contact-phone]` remain as placeholders. Needs to be filled before public launch.

4. **Packagist `1.0.0` not indexed** — All 5 packages registered on Packagist with `dev-main` indexed. `1.0.0` tags pushed but not yet indexed by Packagist. Webhook not auto-triggering; manual API trigger returns 405 (auth required).

5. **GitHub Pages / repo creation not authorized** — Cannot create repos, push commits, or change Pages settings without explicit authorization.

## Next Steps

- Fill in `[TODO: contact-email]` and `[TODO: contact-phone]` placeholders
- Decide on Google Fonts handling for SDK docs
- Create full Datenschutzerklärung if required
- Verify Packagist `1.0.0` indexing

## Legal Disclaimer

This Impressum is provided for informational purposes and follows German TMG §5 requirements for German-language websites. It is not legal advice. Consult a qualified attorney (Rechtsanwalt) for jurisdiction-specific compliance.
