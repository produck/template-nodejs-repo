# @produck/my-package

Standalone Node.js package following @produck organization standards.

## Structure

```
.
├── src/                     # Source code
│   └── index.mjs           # Main entry point
├── test/                    # Test files
│   └── index.mjs           # Test suite
├── package.json            # Project configuration
├── .editorconfig           # Editor settings
├── .gitattributes          # Git configuration
└── docs/                   # Documentation
```

## Getting Started

### 1. Install dependencies

```bash
npm run deps:install
```

### 2. Write code

Edit `src/index.mjs` with your module implementation.

### 3. Write tests

Add tests to `test/index.mjs` using Node.js native test runner:

```javascript
import { describe, it } from 'node:test';
import { strict as assert } from 'node:assert';
import { yourFunction } from '../src/index.mjs';

describe('Your module', () => {
  it('should do something', () => {
    assert.equal(yourFunction(), expected);
  });
});
```

### 4. Run commands

```bash
npm run test        # Run tests
npm run coverage    # Generate coverage report
npm run lint        # Run linter
npm run publish     # Publish to npm
```

## Scripts Reference

All scripts follow @produck organization standards:

| Script | Description |
|--------|-------------|
| `deps:install` | Install dependencies (npm install) |
| `test` | Run tests using Node.js native test runner |
| `coverage` | Generate coverage report (c8) |
| `lint` | Run ESLint (requires eslint config) |
| `publish` | Publish to npm registry |

## Testing

This template uses Node.js built-in test runner (no external framework).

Run tests:
```bash
npm run test
```

Generate coverage:
```bash
npm run coverage
```

Coverage reports are generated in `coverage/` directory.

## Publishing

Before publishing, update version in `package.json`:

```bash
npm run publish
```

See [nodejs-initialization.md](docs/nodejs-initialization.md) for
publication details.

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
