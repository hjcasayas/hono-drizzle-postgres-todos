import { Hono } from "hono";
import { getTodosByUserId } from "./db/queries.js";
import type { UUID } from "node:crypto";

const app = new Hono();

app.get("/todos", async (c) => {
  const userId = c.req.query("userId");

  try {
    const todos = await getTodosByUserId(userId as UUID);
    return c.json({ data: todos }, 200);
  } catch (error) {
    console.error(error);
    return c.json({ error: "Internal servier error" }, 500);
  }
});

export default app;
