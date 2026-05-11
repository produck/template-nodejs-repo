# @produck/workspace - Monorepo Template

Monorepo workspace structure for @produck projects using Lerna.

## Structure

```
.
├── packages/
│   └── main/                 # Main package
│       ├── src/             # Source code
│       ├── test/            # Test files
│       └── package.json
├── lerna.json               # Lerna configuration
├── package.json             # Root workspace config
└── [shared config files]    # .editorconfig, .gitattributes, etc.
```

## Getting Started

### 1. Install dependencies

```bash
npm run deps:install
```

This installs root-level devDependencies and links workspace packages.

### 2. Add packages

To add more packages to the monorepo:

```bash
mkdir -p packages/your-package/{src,test}
cp packages/main/package.json packages/your-package/package.json
# Edit the new package.json to update name and description
```

### 3. Run scripts

```bash
npm run test        # Run tests in all packages
npm run coverage    # Generate coverage reports
npm run lint        # Lint all packages
npm run publish     # Publish to npm using Lerna
```

## Scripts Reference

All scripts follow @produck organization standards:

| Script | Description |
|--------|-------------|
| `deps:install` | Install dependencies (npm install) |
| `test` | Run tests using Node.js native test runner |
| `coverage` | Generate coverage report (c8) |
| `lint` | Run ESLint (requires eslint config) |
| `publish` | Publish packages using Lerna |

## Package Configuration

Each package in `packages/` must have:
- `package.json` with all required scripts
- `src/index.mjs` as main entry point (ESM)
- `test/index.mjs` for tests
- Node.js LTS requirement in `engines`

## Version Management

Versions are managed by Lerna. To publish:

```bash
npm run publish
```

See [lerna.json](lerna.json) for version mode (independent by default).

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
