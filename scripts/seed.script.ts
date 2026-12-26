import { reset, seed } from "drizzle-seed";

import * as schema from "../src/db/schema.js";
import { db, pool } from "../src/db/db.js";

export const seedDb = async function () {
  await reset(db, schema);
  await seed(db, schema).refine((funcs) => ({
    usersTable: {
      columns: {
        age: funcs.int({ minValue: 1, maxValue: 120 }),
      },
      count: 10,
      with: {
        todosTable: 10,
      },
    },
    todosTable: {
      columns: {
        title: funcs.valuesFromArray({
          values: [
            "But groceries",
            "Walk the dog",
            "Read a book",
            "Write some code",
            "Go for a run",
          ],
        }),
        description: funcs.valuesFromArray({
          values: [
            "very carefully",
            "very focused",
            "remember to stretch",
            "keep things clean",
          ],
        }),
      },
    },
  }));
};

seedDb()
  .then(() => {
    console.log("Database is seeded successfully.");
    return pool.end();
  })
  .catch((error) => {
    console.log(error);
    return pool.end();
  });
