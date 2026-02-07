# Backend Operating Agreement (Permanent)

## Purpose
These are permanent rules for backend delivery in this repo.
They exist to keep implementations fast, correct, and scalable under DDD + hexagonal architecture.

## Priority Order
If rules conflict:
1. Correctness and data integrity.
2. Explicit architecture boundaries.
3. Operational reliability.
4. Speed of implementation.

## Core Rules
1. Controllers/routes stay thin.
2. Business logic belongs to use cases and domain.
3. Infrastructure concerns (DB, external APIs, queues) stay behind ports/adapters.
4. Domain layer has zero dependency on Express or transport details.
5. Fail fast on invalid input and return clear error responses.

## Required Task Loop
1. Define use case behavior and contract.
2. Implement domain and application logic.
3. Implement infrastructure adapters.
4. Wire HTTP interface and map errors.
5. Build and endpoint smoke test.

## Example Prompt Contract For LLMs
```md
Implement backend feature [X] using DDD + hex.
- Keep route handlers thin.
- Put core behavior in application use case.
- Use interfaces for external dependencies.
- Return changed files and run commands.
```

## Definition Of Done
```bash
npm run build
```
- Build passes.
- Endpoint behavior matches contract.
- No business logic in route files.
