# Backend TODOs And NOT TODOs

## TODOs (Always)
1. Define a use case before adding route handlers.
2. Keep request/response mapping separate from business logic.
3. Introduce interfaces for time, persistence, and external services.
4. Return consistent JSON response shapes.
5. Add clear error messages and status codes.
6. Keep startup wiring in `main.ts` only.

## NOT TODOs (Never)
1. Do not put complex domain rules in Express handlers.
2. Do not import database clients directly into `domain` or `application`.
3. Do not leak framework types into pure domain objects.
4. Do not couple route paths to internal model naming.
5. Do not skip input validation for public endpoints.

## Good Pattern
```ts
// interfaces/http/createApp.ts
app.get("/api/hello", (_req, res) => {
  res.json(createGreeting.execute());
});
```

## Anti-Pattern
```ts
// interfaces/http/createApp.ts
app.get("/api/hello", async (_req, res) => {
  // BAD: direct DB call + business rules mixed in endpoint
  const row = await db.query("select * from table");
  if (row.count > 10) {
    // business policy in transport layer
  }
  res.json(row);
});
```

## Fast Delivery Rule
For new endpoints:
1. One endpoint.
2. One use case.
3. One adapter.
Ship first vertical slice, then iterate.
