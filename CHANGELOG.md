# Changelog

All notable changes to `codemirror-lang-asp` are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[semantic versioning](https://semver.org/spec/v2.0.0.html) over what the package
exposes: node names and the exported JavaScript API.

The tree-sitter-clingo version the grammar follows is recorded in `package.json` under
`clingo`.

## [Unreleased]

### Added

- The syntax tree-sitter-clingo v1.0.8 adds: `#parts` (nodes `Parts` and `ProgramPart`),
  digit grouping in numbers (`1'000`), the escapes `\t`, `\r` and `\u{...}` in strings
  and f-strings, and empty definitions in `#theory` (`#theory t{s{}; ; &a/0: s, any}.`).

### Changed

- The grammar follows tree-sitter-clingo where it and clingo differ. So these are now
  parse errors: an unknown directive such as `#showa`, a `\` that starts no escape and a
  lone `}` in f-strings, a sign before a `#sort` aggregate, a term definition after an
  atom definition in `#theory`, variables, `_`, pools, intervals and `@` functions in
  `#const`, and an unterminated block comment. A block comment ends at its `*%` even
  after a `%` inside it.
- `**` binds tighter than unary minus: `-2**2` is `-(2**2)`.
- `package.json` no longer records a clingo version under `clingo`, only the
  tree-sitter-clingo version.

## [0.1.1] - 2026-11-12

### Changed

- No changes to what the package contains. Releases are now staged on npm with
  `npm stage publish` and go live once a maintainer approves them with 2FA; this is the
  first release made that way.

## [0.1.0] - 2026-11-12

### Added

- `codemirror-lang-asp`: a CodeMirror 6 language for clingo's ASP language (Lezer
  parser) with highlighting, folding, indentation, completion of `#` directives, and
  Python and Lua highlighting inside `#script` blocks.
