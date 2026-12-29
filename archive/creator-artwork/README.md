# Eight illustrations from archived Creator templates

[The selection](selection.json) lists the eight artwork IDs and labels. The [restoration patch](restore.patch) contains their drawing code, gallery entries, Airwaves controls and legacy version switch. Keep the archive with the project source. Neither portable app loads it.

Welcome Templates includes 17 template illustrations and Neon Tide. Designer retains its 11 artwork choices. To switch libraries from the project root, use Node.js and GNU patch.

- `sh archive/creator-artwork/library.sh restore` brings back just these eight illustrations, for 26 choices in Templates and 19 in Designer. The gallery keeps its 17 cards.
- `sh archive/creator-artwork/library.sh shelve` returns to 18 choices in Templates and 11 in Designer.

The [older Creator cards](../creator-templates/README.md) use these illustrations, and the [42 optional illustrations](../optional-artwork/README.md) use some of their drawing helpers. Restoring either group automatically includes the eight. To return to the standard library after restoring other groups, shelve those groups first.

Each switch checks the staged source and rebuilds both pages. Save your work before reopening the browser or JavaFX app. Archived selections retain their IDs, but their images are left out of previews and exports while absent. Restore the artwork before clearing or replacing a saved selection to recover it.
