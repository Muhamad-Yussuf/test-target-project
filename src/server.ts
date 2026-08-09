import { Hono } from "hono"

// Minimal Hono app for exercising Documentation Agent's document-api skill
// (it scans for app.get/post/put/delete route registrations). Not wired
// up to actually run — no server start call — this file exists purely as
// a route-shaped fixture.

const app = new Hono()

app.get("/health", (c) => c.json({ status: "ok" }))
app.get("/users/:id", (c) => c.json({ id: c.req.param("id") }))
app.post("/users", async (c) => c.json({ created: true }))
app.put("/users/:id", async (c) => c.json({ updated: true }))
app.delete("/users/:id", (c) => c.json({ deleted: true }))

export default app
