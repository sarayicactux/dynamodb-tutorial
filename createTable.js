import { CreateTableCommand } from "@aws-sdk/client-dynamodb";
import { ddb } from "./db.js";
/**
 * @typedef {Object} Todo
 * @property {string} userId
 * @property {string} todoId
 * @property {string} title
 * @property {string} status
 * @property {string} createdAt
 */
async function createTable() {
  const params = {
    TableName: "Todos",
    KeySchema: [
      { AttributeName: "userId", KeyType: "HASH" },   // Partition key
      { AttributeName: "todoId", KeyType: "RANGE" },  // Sort key
    ],
    AttributeDefinitions: [
      { AttributeName: "userId", AttributeType: "S" },
      { AttributeName: "todoId", AttributeType: "S" },
    ],
    BillingMode: "PAY_PER_REQUEST", // ساده‌ترین حالت
  };

  try {
    const data = await ddb.send(new CreateTableCommand(params));
    console.log("Table created:", data);
  } catch (err) {
    console.error("Error", err);
  }
}

createTable();
