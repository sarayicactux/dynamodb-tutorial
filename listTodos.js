// listTodos.js
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";

export async function listTodos(userId) {
  if (!userId) {
    throw new Error("userId اجباری است");
  }

  try {
    const result = await ddb.send(new QueryCommand({
      TableName: "Todos",
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: {
        ":uid": userId
      }
    }));

    if (!result.Items || result.Items.length === 0) {
      console.log("⚠️ هیچ todo ای برای این کاربر پیدا نشد");
      return [];
    }

    console.log("✅ todos پیدا شدند:", result.Items);
    return result.Items;
  } catch (err) {
    console.error("❌ خطا در خواندن todos:", err);
  }
}

// تست
listTodos("user124");
