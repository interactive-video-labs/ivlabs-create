# Security Policy

## Supported Versions

Security fixes are provided for the latest published npm release of
`ivlabs-create` and the current `main` branch. Older releases may receive
fixes when maintainers determine that an issue is severe or otherwise
appropriate for backporting.

| Version | Supported |
| :------ | :------ |
| Latest published npm release | Yes |
| `main` branch | Yes |
| Older releases | No, except by maintainer discretion |

## Reporting a Vulnerability

Please report suspected vulnerabilities privately through GitHub:

1. Open the [security advisory form](https://github.com/interactive-video-labs/ivlabs-create/security/advisories/new).
2. Describe the affected component and version, reproduction steps, potential
   impact, and any proof of concept or suggested remediation.
3. Do not include credentials, personal data, production data, or live service
   details in a public issue or report.

If private vulnerability reporting is unavailable, open a minimal GitHub issue
without sensitive details and note that you need a private channel. Avoid
publishing a full proof of concept before maintainers coordinate a disclosure.

Reports are reviewed as time permits. We will acknowledge credible reports,
confirm whether the issue is accepted, and work with the reporter on an
appropriate fix and disclosure timeline. Timelines may vary based on severity,
reproducer quality, and maintainer availability.

Please allow maintainers to investigate and release a fix before public
disclosure. We will credit reporters who want to be acknowledged, unless they
prefer to remain anonymous.

## Security Considerations

`ivlabs-create` generates application source and configuration intended to be
used and secured by the host project.

- Review and adapt authentication and authorization before deploying a
  generated application.
- Use HTTPS and short-lived, appropriately scoped credentials for media and API
  access. Never embed privileged API keys or secrets in generated client code.
- Treat scaffold names, paths, and interactive input as untrusted. Generated
  projects should validate values and avoid unsafe filesystem or shell
  operations.
- Treat request bodies and external data in generated applications as
  untrusted input.
- Protect database access and stored session, decision, media, and entitlement
  data according to the host application's security requirements.
- Review dependencies and keep the CLI and generated applications updated.

## Out of Scope

The following reports are not considered vulnerabilities by themselves unless
they demonstrate a security impact caused by this project:

- Issues that require physical access to an unlocked end-user device.
- Information exposed through application logs, database access, or host
  configuration, without a defect in this project.
- Deployment weaknesses caused solely by missing authentication,
  authorization, or transport security in a generated application.
- Vulnerabilities only in third-party dependencies, without a demonstrated
  impact in this project.
- Denial-of-service findings that require local development-tool access or rely
  on unrealistic resource assumptions.

## Safe Testing

Do not test vulnerabilities against systems or accounts you do not own or have
explicit permission to test. Minimize test data, avoid modifying production
content, and stop testing if it could affect availability or privacy.
