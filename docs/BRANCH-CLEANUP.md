# Portfolio branch maintenance

Issue: [apps#14](https://github.com/davidlwatsonjr/apps/issues/14).

The proposed deterministic daily GitHub Actions cleanup is implemented for a **private owner-controlled repository**, avoiding public exposure of private repository names, branch refs and recovery SHAs. The default is dry-run; activation follows review, credential verification and the risk-based merge approval in the portfolio Pull Request Handling Standard. The private host stores its full operational instructions, tested code, and seven-day recovery reports.

The scheduled workflow is configured for `17 6 * * *` UTC, enumerates GitHub App installation repositories (including newly created repositories when the App is installed for all repositories), and excludes archived/fork/disabled, protected/ruleset-covered, default, permanent and active-PR branches. It requires exact branch-tip SHA identity with the most recent merged PR and verified merge commit ancestry in the target branch. Deletion uses an exact-SHA git force-with-lease and readback; missing evidence fails closed. No separate paid service or AI is used. Private GitHub Actions included-minutes quota must be checked before activation.

Provisioning and gate audit: choose **Automatically delete head branches** only for repositories where long-lived/deployment/release branches cannot be PR heads. Record exemptions and apply the same native setting audit to each new repository. The daily App uses no repository-administration rights and cannot change native settings. Preserve every existing branch-protection, release, approval, and deployment gate. A native-settings audit and first production cleanup remain acceptance gates of apps#14.
