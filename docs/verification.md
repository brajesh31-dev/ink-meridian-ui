# Verification

Use Node 22+ with Playwright and Chromium in the test tooling environment. The runtime has no external dependencies. For a local browser provide CHROMIUM_PATH if needed.

~~~sh
qa_dir="$(mktemp -d)"
npm install --prefix "$qa_dir" --ignore-scripts playwright@1.62.1
"$qa_dir/node_modules/.bin/playwright" install chromium
npm test
npm run build
npm run pack
(cd artifacts && sha256sum --check SHA256SUMS)
NODE_PATH="$qa_dir/node_modules" npm run test:browser
~~~

Check actual keyboard, mouse, touch and reduced motion in the root and independent routes. Confirm all eight leaf archives register only their own element and the umbrella registers all eight. Compare the exact static SHA and remote package assets independently before marking publication complete.

## Separate the gates

| Gate | Evidence to capture |
| --- | --- |
| Source | Exact `main` SHA and test result for that SHA. |
| Pages | [Live version manifest](https://brajesh31-dev.github.io/ink-meridian-ui/version.json) matches the intended deployed SHA; verify one standalone route as well as the gallery. |
| Download | SHA-256 checks match the exact downloaded archive; repeat for independent instruments rather than reusing an umbrella consumer. |
| Package registry | Exact scoped name and version resolve in the intended registry and an isolated install imports only the documented component. |

If Pages still reports an earlier commit, check the deployment status before debugging the UI. An earlier site or a passing offline archive install alone is not evidence that publication finished.

The built survey ticket is verified at 390px: accept a keyboard heading, choose two distinct stops in a deliberate order, then reset without emitting a component event. Validate every relative guide path and its source-first README index. Inspect Dependabot, CodeQL, secrets, and malware results as separate release gates. An individual workflow success doesn't clear an unresolved alert; use GitHub's native views as well.
