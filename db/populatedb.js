#! /usr/bin/env node
const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 ),
  text VARCHAR ( 500 ),
  added TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP

);

INSERT INTO messages (username, text) 
VALUES
  ('Obi-Wan', 'Hello there!'),
  ('Palpatine', 'Powerrrrrr!'),
  ('Dutch', 'Tahiti!');

`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: `postgresql://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:5432/${process.env.DB_NAME}`,
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();
