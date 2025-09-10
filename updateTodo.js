// updateTodo.js
import { UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";

async function updateTodo(userId, todoId, { title, status }) {
  if (!userId || !todoId) throw new Error("userId و todoId اجباری هستند");
  if (!title && !status) throw new Error("حداقل یک فیلد برای update باید بدی");

  try {
    // آماده‌سازی expression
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

    // حذف کامای اضافی آخر
    updateExpression = updateExpression.replace(/,$/, "");

    const result = await ddb.send(new UpdateCommand({
      TableName: "Todos",
      Key: { userId, todoId },
      UpdateExpression: updateExpression,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: "ALL_NEW" // برگشت آیتم بعد از update
    }));

    console.log("✅ Todo updated:", result.Attributes);
    return result.Attributes;

  } catch (err) {
    console.error("❌ خطا در update todo:", err);
  }
}

// تست
updateTodo("user123", "42e6e82b-0667-4e6e-8a71-81b50846b245", { title: "dige tamame,Palang mazandaran oomade", status: "DONE" });
