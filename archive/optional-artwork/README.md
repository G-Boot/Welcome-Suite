# Optional artwork

The 42 entries in [selection.json](selection.json) are archived by artwork ID. The [restoration patch](restore.patch) holds their original drawing code, picker labels, legacy variants and dispatch logic. Neither application loads this folder. Keep it with the development source.

From the project root, run `sh archive/optional-artwork/library.sh restore` to restore 68 choices in Templates and 61 in Designer and rebuild both apps. Use `sh archive/optional-artwork/library.sh shelve` to return to 26 and 19 choices respectively. The [eight illustrations from archived Creator templates](../creator-artwork/README.md) are restored automatically with this set. Shelve those eight separately to return to the standard 18 and 11 choices. Both commands require Node and GNU patch. Reload the browser page or reopen the standalone launcher after saving work.

Keep the archive when editing shared artwork. If a later source change conflicts with the patch, the script stops before replacing the source. Merge the affected drawing functions and selection entries manually in a working copy. For a single illustration, use its ID and label to locate its generator and any shared helpers. Template IDs can be identical to older artwork IDs.

Drafts with an archived background retain its ID. In a replaceable background picker, the archived selection is flagged and the exported welcome omits that image. Restore the library before replacing the selection to recover it. Fixed scenes retain their existing migration rules. Older test cases that explicitly exercise archived artwork can run in a restored working copy.
