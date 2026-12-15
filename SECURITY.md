# Security 🔐

Use [private vulnerability reporting](https://github.com/brajesh31-dev/ink-meridian-ui/security/advisories/new) rather than a public issue for suspected vulnerabilities, tampered archives, malicious content or a leaked credential. Include the exact tag or source SHA, affected route or leaf, what you observed, and a safe minimal description. Do not post secret values, private customer information or real survey coordinates. If a token may be compromised, revoke it through its issuer; removing it from the current branch does not make it safe.

## Boundaries

The UI kit is static and its controls depend on fictional artwork, local browser state and native inputs. It does not provide a navigation service, authenticate surveyors, upload data, or grant a host app security properties. Validate host-provided data and install dependencies from the intended registry. Keep GitHub Packages credentials in approved secret storage, not in repository URLs or checked-in npm settings.

## Release evidence

CodeQL, a history secret scan, a known-malware scan and native alert views cover different risks. Review each result separately, including Dependabot. Builds should verify the exact main revision and download integrity. Do not republish a tag to hide a scan failure. See [Verification](docs/verification.md) and [Dependency policy](docs/dependency-policy.md).
