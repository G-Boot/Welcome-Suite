# Archived Creator templates

[The list of eleven cards](selection.json) uses the original saved template IDs. [The restoration patch](restore.patch) holds the template definitions, gallery ordering and related help. Keep this folder with the source. It is excluded from the portable pages.

Run from the project root with Node.js and GNU patch installed.

- `sh archive/creator-templates/library.sh restore` restores the 28-card gallery.
- `sh archive/creator-templates/library.sh shelve` returns to the 17-card gallery.

The script applies the change in a temporary copy and checks the remaining factory exports before updating the source and both HTML files. A patch conflict stops the switch. Save your edits before reopening a browser page or standalone launcher.

Restoring the cards also restores [their eight illustrations](../creator-artwork/README.md). Shelving the cards leaves those illustrations available until you shelve them separately. [Optional artwork](../optional-artwork/README.md) controls the 42 additional illustrations. Designer uses the original `picture` model and its Neon Tide default in either gallery. Twin Horizons uses an external wallpaper when restored.

Creator retains inactive draft and default records in its existing workspace. Restoring the gallery makes them available again. An archived template selected at launch falls back to Garden Gate. The original full-catalogue tests that reference the archived IDs can be run in a separate restored copy with both libraries enabled.
