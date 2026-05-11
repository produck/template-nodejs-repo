# @produck/template-nodejs-repo

Node.js project template following @produck organization standards.

This is a **template repository**. Choose the branch that matches your
project type and use "Use this template" to create your new repository.

## Project Modes

Choose one of the following branches based on your project structure:

### [template-monorepo](../../tree/template-monorepo)

Monorepo workspace using Lerna/npm workspaces.

- **Structure:** Multiple packages under `packages/` directory
- **Best for:** Mono-packages, shared libraries, multi-service projects
- **Key files:** `lerna.json`, root `package.json` with workspaces
- **Examples:** @produck/is-sub-constructor

### [template-standalone](../../tree/template-standalone)

Single-package standalone project.

- **Structure:** Single package at root level
- **Best for:** Single-purpose libraries, applications
- **Key files:** Root `package.json`, `src/`, `test/` directories
- **Examples:** Individual utilities, services

## Shared Standards

All branches inherit the organization baselines from the `main` branch:

- **Commit convention:** [TAG] <target>: summary format
  (See [commit-convention.md](docs/commit-convention.md))
- **Editor config:** 2-space indent, UTF-8, 80-char markdown lines
  (See [.editorconfig](.editorconfig))
- **Line endings:** LF by default, CRLF for Windows scripts
  (See [.gitattributes](.gitattributes))
- **Dependencies:** npm only, LTS Node.js
  (See [nodejs-initialization.md](docs/nodejs-initialization.md))

## How to Use This Template

1. Visit the branch you want (template-monorepo or template-standalone)
2. Click **"Use this template"** button
3. Create your new repository with this template
4. Follow the README in the generated repository

## Contributing

Before contributing, read [CONTRIBUTING.md](CONTRIBUTING.md) for:
- Commit message rules
- Language conventions
- Pull request guidelines

## References

For detailed standards and rationale, see:
- [AI Collaboration Baseline](docs/ai-collaboration.md)
- [Commit Convention](docs/commit-convention.md)
- [Node.js Initialization](docs/nodejs-initialization.md)

## License

MIT
