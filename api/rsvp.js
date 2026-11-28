/**
 * Vercel Serverless Function — RSVP / Wishes (Neon Postgres)
 *
 * GET  /api/rsvp  → daftar ucapan (terbaru dulu)
 * POST /api/rsvp  → simpan RSVP + doa
 *
 * Env: DATABASE_URL (Neon connection string)
 */
import { neon } from "@neondatabase/serverless";

function cors(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
}

function json(res, status, body) {
  cors(res);
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(status).json(body);
}

function getSql() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL / POSTGRES_URL belum di-set di Vercel Environment Variables"
    );
  }
  return neon(url);
}

function sanitize(payload) {
  const name = String(payload.name || "").trim().slice(0, 120);
  const attendance = String(payload.attendance || "").trim().slice(0, 40);
  const wishes = String(payload.wishes || "").trim().slice(0, 1000);
  let guests = Number(payload.guests);
  if (!Number.isFinite(guests) || guests < 0) guests = 0;
  guests = Math.min(Math.floor(guests), 20);

  if (!name) throw new Error("Nama wajib diisi");
  if (!wishes) throw new Error("Ucapan wajib diisi");

  return { name, attendance, guests, wishes };
}

export default async function handler(req, res) {
  cors(res);

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  try {
    const sql = getSql();

    if (req.method === "GET") {
      const rows = await sql`
        SELECT id, name, attendance, guests, wishes, created_at
        FROM wishes
        ORDER BY created_at DESC
        LIMIT 100
      `;
      return json(res, 200, { wishes: rows });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const data = sanitize(body);

      const rows = await sql`
        INSERT INTO wishes (name, attendance, guests, wishes)
        VALUES (${data.name}, ${data.attendance}, ${data.guests}, ${data.wishes})
        RETURNING id, name, attendance, guests, wishes, created_at
      `;

      return json(res, 201, { ok: true, wish: rows[0] });
    }

    return json(res, 405, { error: "Method not allowed" });
  } catch (err) {
    console.error("[api/rsvp]", err);
    const message = err && err.message ? err.message : "Server error";
    const status = message.includes("DATABASE_URL") ? 500 : 400;
    return json(res, status, { error: message });
  }
}
