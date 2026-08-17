import neo4j, { type Driver } from "neo4j-driver";

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

if (!uri || !username || !password) {
  throw new Error(
    "Missing CognoDB environment variables. Please check .env.local"
  );
}

const globalForNeo4j = globalThis as unknown as {
  neo4jDriver?: Driver;
};

export const driver =
  globalForNeo4j.neo4jDriver ??
  neo4j.driver(uri, neo4j.auth.basic(username, password));

if (process.env.NODE_ENV !== "production") {
  globalForNeo4j.neo4jDriver = driver;
}

export async function verifyDatabaseConnection() {
  await driver.verifyConnectivity();
}

export async function runQuery(
  query: string,
  params: Record<string, unknown> = {}
) {
  const result = await driver.executeQuery(query, params);

  return result.records;
}