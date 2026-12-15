# Troubleshooting

| Symptom | What to check |
| --- | --- |
| A custom element stays blank | Serve over HTTP, check the leaf path and module MIME type, then wait for its definition. A native browser leaf does not need the gallery. |
| The needle appears to turn farther than expected | Verify the accepted heading independently from the moving needle at 0°/360°. See [motion notes](choreography.md). |
| A host summary did not change | Listen on the intended element. Programmatically assigning a value is silent, and a canceled preview never updates the ticket. Update your own view once after restoration. |
| The wrong package seems installed | Use the exact scope and version with the right registry. An npm-format archive is not a claim that the public npm registry serves it. |
| Pages shows an older revision | Compare its version manifest with the GitHub Actions deployment for the intended commit. Don't replace a tag to force Pages to change. |

If the [live desk](https://brajesh31-dev.github.io/ink-meridian-ui/) works and the host does not, reduce the host to one control and add back layout and event handling gradually. Report the smallest difference with the existing sample art.
