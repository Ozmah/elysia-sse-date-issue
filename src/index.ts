import { Elysia, sse } from "elysia";

const app = new Elysia()
  .post("/stream", async function* () {
    yield sse({
      data: {
        // This string looks like a date - will be auto-converted to Date object
        date: "01/05/2026",
        // These don't match date patterns
        folio: "123456789",
        name: "John Doe",
      },
    });
  })
  .listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

export type App = typeof app;
