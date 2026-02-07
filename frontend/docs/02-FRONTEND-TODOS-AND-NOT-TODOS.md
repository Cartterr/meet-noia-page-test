# Frontend TODOs And NOT TODOs

## TODOs (Always)
1. Start from a use case, not from a random component.
2. Keep adapter code behind an interface.
3. Use strict TypeScript types for public boundaries.
4. Handle loading, success, and error states explicitly.
5. Keep components small and composable.
6. Add a short README note when behavior changes.

## NOT TODOs (Never)
1. Do not place business decisions directly in JSX/template render code.
2. Do not call backend APIs from many components without a gateway.
3. Do not pass raw API payloads across the UI tree.
4. Do not introduce global state for one-screen local behavior.
5. Do not hide side effects in utility files with vague names.

## Good Pattern
```ts
// ui/main.ts
const useCase = new GetGreetingUseCase(new BackendGreetingGateway(baseUrl));
const greeting = await useCase.execute();
renderGreeting(root, greeting);
```

## Anti-Pattern
```ts
// ui/main.ts
const response = await fetch("/api/hello");
const json = await response.json();
// Random transformation and validation inline in UI (avoid)
```

## Fast Delivery Rule
For urgent pages, keep vertical slices thin:
1. One use case.
2. One adapter.
3. One view entry.
Ship, then extend.
