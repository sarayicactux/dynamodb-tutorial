// getTodo.js
import { GetCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";

async function getTodo(userId, todoId) {
  if (!userId || !todoId) {
    throw new Error("userId و todoId اجباری هستند");
  }

  try {
    const result = await ddb.send(new GetCommand({
      TableName: "Todos",
      Key: { userId, todoId }
    }));
    if (!result.Item) {
      console.log("⚠️ هیچ رکوردی پیدا نشد");
      return null;
    }

    console.log("✅ رکورد پیدا شد:", result.Item);
    return result.Item;
  } catch (err) {
    console.error("❌ خطا در خواندن todo:", err);
  }
}

// تست
getTodo("user123", "42e6e82b-0667-4e6e-8a71-81b50846b245");

/*
createTodo("user123", "یادگیری DynamoDB");
createTodo("user124", "یادگیری DynamoDB");
createTodo("user125", "یادگیری DynamoDB");
createTodo("user126", "یادگیری DynamoDB");
createTodo("user123", "یادگیری دینامو دیبی");
createTodo("user124", "یادگیری دینامو دیبی");
createTodo("user125", "یادگیری دینامو دیبی");
createTodo("user126", "یادگیری دینامو دیبی");
createTodo("user123", "یادگیری AWS");
createTodo("user124", "یادگیری AWS");
createTodo("user125", "یادگیری AWS");
createTodo("user126", "یادگیری AWS");
*/