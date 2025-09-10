// createTodo.js
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { ddb } from "./db.js";

async function createTodo(userId, title) {
  if (!userId || !title) {
    throw new Error("userId و title اجباری هستند");
  }

  const todo = {
    userId,
    todoId: '234234234234234',
    title,
    status: "OPEN",
    createdAt: new Date().toISOString(),
  };

  try {
    const result = await ddb.send(new PutCommand({
      TableName: "Todos",
      Item: todo,
      ConditionExpression: "attribute_not_exists(userId) AND attribute_not_exists(todoId)"
    }));
    console.log("✅ Todo created:", todo);
    return todo;
  } catch (err) {
    if (err.name === "ConditionalCheckFailedException") {
      console.error("⚠️ Todo با این کلید قبلاً وجود دارد!");
    } else {
      console.error("❌ Error creating todo:", err);
    }
  }
}

// تست
createTodo("user123", "یادگیری DynamoDB");
