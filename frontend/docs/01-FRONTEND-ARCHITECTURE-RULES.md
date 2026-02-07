# Frontend Architecture Rules (DDD + Hexagonal)

## Layer Boundaries
Use this structure:
```txt
src/
  domain/
  application/
  infrastructure/
  ui/
  main.ts
```

## Allowed Dependencies
1. `ui` -> `application`
2. `application` -> `domain`
3. `infrastructure` -> `application` and `domain`
4. `domain` -> no internal layer dependencies

## Good Example
```ts
// application/GetGreetingUseCase.ts
export interface GreetingGateway {
  fetchGreeting: () => Promise<Greeting>;
}

export class GetGreetingUseCase {
  constructor(private readonly gateway: GreetingGateway) {}
  execute() {
    return this.gateway.fetchGreeting();
  }
}
```

## Bad Example
```ts
// ui/MyComponent.ts
// BAD: UI component calls fetch and transforms domain logic inline
const data = await fetch("/api/hello").then((r) => r.json());
if (data.kind === "vip") {
  // business rules here (wrong layer)
}
```

## Rule For State
1. Keep view state in UI layer.
2. Keep business invariants in domain/application.
3. Never let API response shapes leak directly into all components.

## Rule For Changes
When adding a feature:
1. Create or update domain type/value object.
2. Create or update use case in `application`.
3. Implement/adjust adapter in `infrastructure`.
4. Update UI render logic.
