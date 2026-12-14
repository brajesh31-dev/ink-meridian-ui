# Release checklist

Verify the final checkout and address applicable issues, pull requests, Dependabot alerts, and workflow failures. Hosted CI and live Pages must refer to the same current main SHA. Dispatch the verified release only with that SHA and version. The workflow checks exact version.json, clean open issue and PR queues, package integrity and independent authenticated registry installs before creating a new release. Never rewrite an existing tag. Check npmjs.com separately and do not confuse it with GitHub Packages.
