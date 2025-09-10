// deleteTodo.js
import { DeleteCommand } from "@aws-sdk/lib-dynamodb";
import { ddb } from "./db.js";

async function deleteTodo(userId, todoId) {
  if (!userId || !todoId) throw new Error("userId و todoId اجباری هستند");

  try {
    const result = await ddb.send(new DeleteCommand({
      TableName: "Todos",
      Key: { userId, todoId },
      ReturnValues: "ALL_OLD" // برمی‌گرداند آیتم قبل از حذف
    }));

    if (!result.Attributes) {
      console.log("⚠️ آیتمی برای حذف پیدا نشد");
      return null;
    }

    console.log("✅ Todo deleted:", result.Attributes);
    return result.Attributes;

  } catch (err) {
    console.error("❌ خطا در حذف todo:", err);
  }
}

// تست
deleteTodo("user123", "9c2d4ee9-2be5-4897-98da-5d2534b28237");
