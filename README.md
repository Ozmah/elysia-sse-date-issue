# Eden Treaty SSE Date Auto-Parsing Issue

Minimal reproducer for Eden Treaty automatically converting date-like strings to `Date` objects in SSE streams.

## Related Issues

- https://github.com/elysiajs/eden/issues/191
- https://github.com/elysiajs/eden/issues/206

## The Issue

Eden Treaty automatically converts strings that match date patterns (e.g., `"01/05/2026"`, `"2024-01-15T10:30:00.000Z"`) to JavaScript `Date` objects when parsing SSE stream data. This behavior is not configurable.

## Setup

```bash
bun install
```

## Reproduce

Terminal 1:
```bash
bun run server
```

Terminal 2:
```bash
bun run client
```

Or run both:
```bash
bun run reproduce
```

## Expected Output

```
date: "01/05/2026" (type: string)
```

## Actual Output

```
date: "Mon Jan 05 2026 00:00:00 GMT-0600" (type: object, isDate: true)

ISSUE CONFIRMED: 'date' was auto-converted from string to Date object
```

## Impact:

- When rendering on React (`Objects are not valid as a React child`)
- TS (expects `string`, receives `Date`)
- String operations on date values
