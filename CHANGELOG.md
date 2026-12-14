# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [3.2.1] - 2026-12-14

The first release of `@zuin-technology/zap` from CI. Its 3.2.0 was published by hand from the same
code, so that npm trusted publishing could be set up for the new package.

### Added

- `express` (`^5.0.0`) as an optional peer dependency. The middleware's `next` parameter is typed as
  Express's `NextFunction` instead of `Function`, so the type declarations import from `express`.

### Changed

- The package is published as `@zuin-technology/zap`, and the repository moved to
  `zuin-technology/zap-nodejs`. Install the new name; `@reflective-technology/zap-nodejs` gets no
  further releases.

### Fixed

- The package loads, and its types resolve. `@reflective-technology/zap-nodejs` 3.2.0's bundles were
  not bundled: they required `./logger`, which is not in the package, and `tslib`, which is not a
  dependency, so loading the package threw. Its type declarations were under `dist/types/src/`, not
  at `dist/types/index.d.ts` where `package.json` points. The build uses `tsconfig.build.json`,
  which covers only `src` with ES module settings.

## [3.2.0] - 2026-09-18

### Changed

- The package is built with TypeScript 6, targeting ES2025.

## [3.1.0] - 2026-09-18

### Added

- Node.js 26 support (`engines`: `20.x || 22.x || 24.x || 26.x`).
- The `RequestWithStartAt` and `ResponseWithStartAt` types are exported:
  `import type { RequestWithStartAt, ResponseWithStartAt } from '@reflective-technology/zap-nodejs'`.

## [3.0.3] - 2026-05-21

### Changed

- Development dependency updates only; the published code is unchanged.

## [3.0.2] - 2026-04-13

### Changed

- Development dependency updates only; the published code is unchanged.

## [3.0.1] - 2026-03-30

3.0.0 was not released; 3.0.1 is the first 3.x release.

### Added

- Node.js 24 support (`engines`: `20.x || 22.x || 24.x`).

### Changed

- The package author's contact is `rd@zuin.ai` (https://www.zuin.ai).

## [2.0.0] - 2026-03-16

### Changed

- The repository uses npm instead of pnpm, and `package.json` no longer sets `packageManager`. The
  published code is unchanged.

## [1.1.0] - 2025-10-16

### Added

- `logger.express(level)` takes the level to log requests at; the default is still `verbose`.

### Changed

- The README documents the middleware as `logger.express()`; it still called it `logger.http()`.

## [1.0.1] - 2025-10-14

### Changed

- The internal import of the env module drops its `.js` extension; the API is unchanged.

## [1.0.0] - 2025-10-14

### Added

- Rewritten in TypeScript, with type declarations in `dist/types`.

### Changed

- **Breaking:** `logger.http()` is renamed to `logger.express()`.
- **Breaking:** the bundles are `dist/cjs/index.js` and `dist/es/index.js`; they were
  `dist/cjs/index.min.js` and `dist/esm/index.min.js`.
- `LOG_LEVEL` is read case-insensitively.

### Fixed

- The caller field shows `unknown:0` instead of throwing when the stack has no usable frame, and it
  also recognises `.ts` files.

## [0.3.0] - 2025-10-14

### Added

- First tagged release: a zap-style JSON logger with `error`, `warn`, `info`, `verbose` and `debug`
  levels, `setLevel()`, the `LOG_LEVEL` environment variable, and `logger.http()` request-logging
  middleware.
- ESM and CommonJS bundles with source maps.

### Removed

- Node.js 18 support.

[unreleased]: https://github.com/zuin-technology/zap-nodejs/compare/v3.2.1...HEAD
[3.2.1]: https://github.com/zuin-technology/zap-nodejs/compare/v3.2.0...v3.2.1
[3.2.0]: https://github.com/zuin-technology/zap-nodejs/compare/v3.1.0...v3.2.0
[3.1.0]: https://github.com/zuin-technology/zap-nodejs/compare/v3.0.3...v3.1.0
[3.0.3]: https://github.com/zuin-technology/zap-nodejs/compare/v3.0.2...v3.0.3
[3.0.2]: https://github.com/zuin-technology/zap-nodejs/compare/v3.0.1...v3.0.2
[3.0.1]: https://github.com/zuin-technology/zap-nodejs/compare/v2.0.0...v3.0.1
[2.0.0]: https://github.com/zuin-technology/zap-nodejs/compare/v1.1.0...v2.0.0
[1.1.0]: https://github.com/zuin-technology/zap-nodejs/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/zuin-technology/zap-nodejs/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/zuin-technology/zap-nodejs/compare/v0.3.0...v1.0.0
[0.3.0]: https://github.com/zuin-technology/zap-nodejs/releases/tag/v0.3.0
