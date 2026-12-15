# Release checklist

Verify the final checkout and address applicable issues, pull requests, Dependabot alerts, and workflow failures. Hosted CI and live Pages must refer to the same current main SHA. Dispatch the verified release only with that SHA and version. The workflow checks exact version.json, clean open issue and PR queues, package integrity and independent authenticated registry installs before creating a new release. Never rewrite an existing tag. Check npmjs.com separately and do not confuse it with GitHub Packages.

## Existing artifact maintenance

For a documentation-only maintenance update, check the existing v1.0.0 downloads and manifest without invoking the publish job. Pages and npm-format archive packaging do not prove registry publication. Before an authorized new tag, check native Dependabot, CodeQL, secret and malware panels, verify their latest workflow results on the same SHA, and resolve remaining issues and PRs. Preserve work on branches that is not represented in main. Public npm is separate and managed by the owner.
