import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";
import { listTodos } from "./listTodos.js";

async function updateTodosByUser(userId, { status, title }) {
  if (!userId) throw new Error("userId اجباری است");
  if (!status && !title) throw new Error("حداقل یک فیلد برای update باید بدی");

  try {
    const todos = await listTodos(userId);

    if (todos.length === 0) {
      console.log("⚠️ هیچ todo برای آپدیت پیدا نشد");
      return;
    }

    for (const todo of todos) {
      let updateExpression = "set";
      const expressionAttributeNames = {};
      const expressionAttributeValues = {};

      if (title) {
        updateExpression += " #t = :t,";
        expressionAttributeNames["#t"] = "title";
        expressionAttributeValues[":t"] = title;
      }
      if (status) {
        updateExpression += " #st = :st,";
        expressionAttributeNames["#st"] = "status";
        expressionAttributeValues[":st"] = status;
      }
      updateExpression = updateExpression.replace(/,$/, "");

      await ddb.send(new UpdateCommand({
        TableName: "Todos",
        Key: { userId, todoId: todo.todoId },
        UpdateExpression: updateExpression,
        ExpressionAttributeNames: expressionAttributeNames,
        ExpressionAttributeValues: expressionAttributeValues,
        ReturnValues: "ALL_NEW"
      }));

      console.log("✅ Updated:", todo.todoId);
    }

    console.log(`✅ تمام ${todos.length} todo های کاربر ${userId} آپدیت شدند`);
  } catch (err) {
    console.error("❌ خطا در آپدیت todos:", err);
  }
}

// تست
updateTodosByUser("user123", { status: "DONE" });
