import { Elysia, sse } from "elysia";

const app = new Elysia()
	.post("/stream", async function* () {
		yield sse({
			data: {
				date: "01/05/2026",
				folio: "123456789",
				name: "John Doe",
			},
		});
	})
	.listen(3000);

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
