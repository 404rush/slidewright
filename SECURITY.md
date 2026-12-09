# Security

Slidewright is a static website and a set of text prompts. It has no accounts, no server code and no runtime dependencies, so the security surface is small. Two things are still worth reporting:

- a page on the site that runs or loads something it shouldn't, such as an injected script or a link to an unexpected domain;
- a prompt that tells an AI model to do something harmful or to ignore its user, whether by mistake or on purpose.

Please report it privately through [GitHub's private vulnerability reporting](https://github.com/404rush/slidewright/security/advisories/new) rather than in a public issue. You'll get a reply within a week, and a fix will be credited to you in the changelog unless you'd rather stay anonymous.
