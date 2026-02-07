# Backend Delivery Checklist

## Before Coding
1. Write endpoint contract (path, input, output, errors).
2. Define domain language used by the use case.
3. Identify required ports (clock, repository, client, queue).

## During Coding
1. Keep domain and application independent from Express.
2. Keep route handlers thin and predictable.
3. Keep infrastructure swappable.
4. Fail fast with explicit error handling.

## Before Merge
1. Run:
```bash
npm run build
```
2. Verify each endpoint with a quick smoke test:
```bash
curl http://localhost:3000/api/health
curl http://localhost:3000/api/hello
```
3. Check folder boundaries are respected.
4. Check no accidental cross-layer imports.

## Quick Market Standard Quality Bar
1. Stable contracts.
2. Thin transport layer.
3. Explicit use cases.
4. Replaceable infrastructure.
5. Repeatable build and local run.
