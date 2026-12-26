import { hash, type UUID } from "node:crypto";
import { db } from "./db.js";
import { todosTable, usersTable } from "./schema.js";
import { eq, desc } from "drizzle-orm";

export type NewUser = {
  email: string;
  password: string;
};

export const insertUser = async function ({ email, password }: NewUser) {
  const passwordHash = hash("shaw56", password, "hex");
  const [user] = await db
    .insert(usersTable)
    .values({ email, passwordHash })
    .returning({ id: usersTable.id });

  return user.id;
};

export const getTodosByUserId = async function (userId: UUID) {
  const todos = await db
    .select()
    .from(todosTable)
    .where(eq(todosTable.userId, userId))
    .orderBy(desc(todosTable.createdAt));

  return todos;
};

export type NewTodo = {
  userId: UUID;
  title: string;
  description?: string;
  completed?: boolean;
};

export const insertTodo = async function (newTodo: NewTodo) {
  const [insertedTodo] = await db
    .insert(todosTable)
    .values(newTodo)
    .returning({ id: todosTable.id });
  return insertedTodo;
};
