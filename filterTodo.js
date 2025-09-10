import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";

async function listTodos(userId, status) {
  if (!userId) {
    throw new Error("userId اجباری است");
  }

  try {
    const params = {
      TableName: "Todos",
      KeyConditionExpression: "userId = :uid",
      ExpressionAttributeValues: {
        ":uid": userId
      }
    };

    if (status) {
      params.FilterExpression = "#st = :st";
      params.ExpressionAttributeNames = { "#st": "status" };
      params.ExpressionAttributeValues[":st"] = status;
    }

    const result = await ddb.send(new QueryCommand(params));

    if (!result.Items || result.Items.length === 0) {
      console.log("⚠️ هیچ todo پیدا نشد");
      return [];
    }

    console.log("✅ todos:", result.Items);
    return result.Items;
  } catch (err) {
    console.error("❌ خطا:", err);
  }
}

// تست
listTodos("user123", "OPEN");
