// db.js
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: "eu-central-1", // هر منطقه‌ای که خواستی
  endpoint: "http://localhost:8000", // اگر Local داری. روی AWS این خط رو حذف کن
  credentials: {
    accessKeyId: "fakeMyKeyId", // فقط برای لوکال
    secretAccessKey: "fakeSecretAccessKey"
  }
});

// DocumentClient کار با آبجکت‌های JSON رو راحت می‌کنه
export const ddb = DynamoDBDocumentClient.from(client, {
  marshallOptions: { removeUndefinedValues: true },
});
