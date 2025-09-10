import { DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";
import { listTodos } from "./listTodos.js";

async function deleteTodosByUser(userId) {
  if (!userId) throw new Error("userId اجباری است");

  try {
    const todos = await listTodos(userId);

    if (todos.length === 0) {
      console.log("⚠️ هیچ todo برای حذف پیدا نشد");
      return;
    }

    for (const todo of todos) {
      await ddb.send(new DeleteCommand({
        TableName: "Todos",
        Key: { userId, todoId: todo.todoId },
      }));
      console.log("✅ حذف شد:", todo.todoId);
    }

    console.log(`✅ تمام ${todos.length} todo های کاربر ${userId} حذف شدند`);

  } catch (err) {
    console.error("❌ خطا در حذف todos:", err);
  }
}

// تست
deleteTodosByUser("user126");
