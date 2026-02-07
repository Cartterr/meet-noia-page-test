# Frontend Delivery Checklist

## Before Coding
1. Confirm expected UX outcome in one sentence.
2. Define domain terms used by this page.
3. Confirm API contract and fallback behavior.

## During Coding
1. Keep domain pure.
2. Keep application use cases framework-agnostic.
3. Keep infrastructure as replaceable adapters.
4. Keep UI focused on rendering and user interactions.

## Before Merge
1. Run:
```bash
npm run build
```
2. Confirm no circular dependency between layers.
3. Confirm errors are user-friendly and actionable.
4. Confirm file names are explicit (`GetXUseCase`, `XGateway`, `renderXView`).

## Quick Market Standard Quality Bar
1. Predictable folder layout.
2. Strict typing at boundaries.
3. Thin UI logic.
4. Easy adapter replacement.
5. Build passes with no manual hacks.
