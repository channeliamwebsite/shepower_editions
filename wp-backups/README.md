# WordPress backups – ShePower editions

Snapshots taken from https://soft-limegreen-bee-31.hostingersite.com via the WP REST API (`?context=edit`).

| Folder | When |
|---|---|
| `2026-12-04-original-before-any-edits/` | Before any Elementor MCP edits (pages 641, 643, 645, 647) |
| `2026-12-04-pre-phase3/` | Immediately before the Phase 3 live migration: pages 641, 643, 645, 647, drafts 804 (3.0) and 818 (4.0), and Code Snippet #6 (React bundle) |
| `2026-12-04-pre-maintenance/` | Before the maintenance phase (2.0 responsive fix, 1.0 videos + navigation): pages 641 and 643 |

Each `page-<id>.json` contains `meta._elementor_data` (the Elementor element tree), `meta._elementor_page_settings`, `template`, `slug`, `status` and the rest of the page record.
`snippet-6-react-bundle.json` / `snippet-6-code.php` are the full Code Snippets #6 record and its PHP (the inlined React bundle loaded on pages 645 and 647).

## Restore
- Elementor page: write `meta._elementor_data` and `meta._elementor_page_settings` (and `template`) back to the page, then clear Elementor's CSS cache (Elementor → Tools → Regenerate CSS).
- React bundle: re-activate Code Snippet #6 in WP Admin → Snippets (it is deactivated, not deleted), or re-create it from `snippet-6-code.php`.
