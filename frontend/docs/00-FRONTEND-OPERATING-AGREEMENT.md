# Frontend Operating Agreement (Permanent)

## Purpose
This file defines the non-negotiable working philosophy for frontend tasks in this repo.
Use these rules every time, for every prompt, for the entire project lifecycle.

## Priority Order
If rules conflict, resolve in this order:
1. Correct behavior for users.
2. Maintainable architecture (DDD + hexagonal boundaries).
3. Delivery speed.
4. Cosmetic preference.

## Core Rules
1. Keep business rules out of UI rendering code.
2. Put orchestration in `application` use cases.
3. Put external calls (HTTP, storage) in `infrastructure`.
4. Keep `domain` independent of browser APIs and frameworks.
5. Prefer small files with explicit names over clever abstractions.

## Required Task Loop
For each change:
1. Define the use case and expected input/output.
2. Implement or update domain model and use case.
3. Adapt infrastructure gateway if external data is needed.
4. Render from UI layer only.
5. Build and smoke test locally before declaring done.

## Example Prompt Contract For LLMs
```md
Implement [feature X] with DDD + hex rules.
- Do not put business logic in UI files.
- Update domain, application, infrastructure, and ui layers explicitly.
- Include minimal tests or checks.
- Return changed file list and run commands used.
```

## Definition Of Done
```bash
npm run build
```
- Build passes.
- Data flow is clear from adapter -> use case -> UI.
- No hidden coupling to unrelated modules.
