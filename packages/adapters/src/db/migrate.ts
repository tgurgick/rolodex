/**
 * Apply generated SQL migrations from ./drizzle
 */

import { drizzle } from 'drizzle-orm/postgres-js';
import { migrate } from 'drizzle-orm/postgres-js/migrator';
import postgres from 'postgres';

const url = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/rolodex';
const client = postgres(url, { max: 1 });

migrate(drizzle(client), { migrationsFolder: './drizzle' })
  .then(() => console.log('Migrations applied'))
  .catch((error) => {
    console.error('Migration failed:', error);
    process.exitCode = 1;
  })
  .finally(() => client.end());
