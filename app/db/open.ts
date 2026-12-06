import * as SQLite from 'expo-sqlite';
import { schemaSql } from './schema';

export const db = SQLite.openDatabaseSync('meters.db');

export function migrate() {
  db.execSync(schemaSql);
}
