# Contributing

Before proposing changes, read the model contract in README.md. Do not include private data, commercial artwork or credentials.

1. Append new IDs to src/catalog.js. Never reuse or reorder existing slots. Use stable IDs in family registrations and their related-model field. The first nine models, finder, notes and labs still use internal numeric slots. Keep the family-specific solver dispatch aligned with its original slot.
2. State units, domains, objective direction, assumptions and what happens on infeasible inputs. Explain any candidate pruning. Add an independent example and edge cases.
3. Check the displayed math, JSON and all three Python templates together. Update coverage counts and tests when extending the catalog. Keep example sizes small enough for interactive use.
4. Run npm run check and npm run verify. Review an actual browser preview including slider changes, reset, downloads, bookmarks and narrow screens.
5. Document the origin, version, permission and license notice for every new third-party asset. Include only material you have the right to contribute.
