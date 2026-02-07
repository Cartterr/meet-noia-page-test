# Backend Architecture Rules (DDD + Hexagonal)

## Layer Boundaries
Use this structure:
```txt
src/
  domain/
  application/
  infrastructure/
  interfaces/http/
  main.ts
```

## Allowed Dependencies
1. `interfaces/http` -> `application`
2. `application` -> `domain`
3. `infrastructure` -> `application` and `domain`
4. `domain` -> no dependency on framework or transport

## Good Example
```ts
// application/CreateGreetingUseCase.ts
export class CreateGreetingUseCase {
  constructor(private readonly clock: ClockPort) {}
  execute(): Greeting {
    return {
      message: "Hello from backend",
      source: "backend",
      createdAt: this.clock.now().toISOString()
    };
  }
}
```

## Bad Example
```ts
// interfaces/http/createApp.ts
app.get("/api/hello", (_req, res) => {
  // BAD: route handler contains business rules and direct infrastructure calls
  if (new Date().getHours() < 12) {
    res.json({ message: "Morning" });
  } else {
    res.json({ message: "Evening" });
  }
});
```

## Rule For Ports
Define external dependencies with interfaces in `application`.
```ts
export interface ClockPort {
  now: () => Date;
}
```
Implement them in `infrastructure`.

## Rule For HTTP
1. Validate input at interface layer.
2. Call one use case per route handler.
3. Map domain/application errors to stable HTTP responses.
