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
