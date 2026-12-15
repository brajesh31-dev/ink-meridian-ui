# Dependency policy

Instrument packages have no external runtime dependency. The browser test runner uses Playwright in an isolated QA installation; it is not an instrument dependency. Check workflow action sources and preserve narrow permissions. When updating the tooling, verify all nine archive installs and mobile/desktop behavior so a runner change cannot silently invalidate distribution.

Read Dependabot security alerts and PRs separately. An action-version branch can lag or duplicate a change already in main. Compare the actual patch and retain unique work before removal. Run CodeQL, secret scanning and known-malware checks independently. Use the exact source revision and verified artifact digests for any authorized publication; see [Release](release.md).
