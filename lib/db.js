import fs from "node:fs";
import path from "node:path";
import { buildSeed } from "./seedData";

/**
 * Tiny JSON-file data store.
 * Kept behind a repository-style API so it can be swapped for SQLite/Postgres
 * later without touching route handlers or pages.
 */

// Data dir is env-overridable so a cloud host can mount a persistent volume
// (e.g. Railway volume at /data) without code changes.
const DATA_DIR = process.env.RUPKOTHA_DATA_DIR || path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

function ensureFile() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const seeded = buildSeed();
    fs.writeFileSync(DB_FILE, JSON.stringify(seeded, null, 2), "utf8");
    return seeded;
  }
  return null;
}

function readDB() {
  const boot = ensureFile();
  if (boot) return boot;
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const db = JSON.parse(raw);
    // tolerate older/partial files
    db.users ??= [];
    db.profiles ??= [];
    db.interests ??= [];
    db.shortlists ??= [];
    db.sessions ??= [];
    db.reports ??= [];
    db.seq ??= {};
    return db;
  } catch {
    const seeded = buildSeed();
    fs.writeFileSync(DB_FILE, JSON.stringify(seeded, null, 2), "utf8");
    return seeded;
  }
}

function writeDB(db) {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(tmp, DB_FILE);
}

function nextId(db, coll, prefix) {
  const n = (db.seq[coll] ?? 0) + 1;
  db.seq[coll] = n;
  return `${prefix}_${String(n).padStart(3, "0")}`;
}

// ── Generic helpers ──────────────────────────────────────────────────────

export function all(coll) {
  return readDB()[coll] ?? [];
}

export function findById(coll, id) {
  return (readDB()[coll] ?? []).find((x) => x.id === id) ?? null;
}

export function findOne(coll, pred) {
  return (readDB()[coll] ?? []).find(pred) ?? null;
}

export function filter(coll, pred) {
  return (readDB()[coll] ?? []).filter(pred);
}

export function insert(coll, doc, prefix) {
  const db = readDB();
  const id = doc.id ?? nextId(db, coll, prefix);
  const record = { id, ...doc };
  db[coll].push(record);
  writeDB(db);
  return record;
}

export function update(coll, id, patch) {
  const db = readDB();
  const idx = (db[coll] ?? []).findIndex((x) => x.id === id);
  if (idx === -1) return null;
  db[coll][idx] = { ...db[coll][idx], ...patch };
  writeDB(db);
  return db[coll][idx];
}

export function remove(coll, pred) {
  const db = readDB();
  const before = (db[coll] ?? []).length;
  db[coll] = (db[coll] ?? []).filter((x) => !pred(x));
  writeDB(db);
  return before - db[coll].length;
}

export function saveDB(db) {
  writeDB(db);
}

export function readRaw() {
  return readDB();
}

/** Reset the store (used by tests / dev "reseed"). */
export function reseed() {
  const seeded = buildSeed();
  writeDB(seeded);
  return seeded;
}
