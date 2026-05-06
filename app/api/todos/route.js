 import pool from '@/lib/db';

export async function GET() {
  const result = await pool.query(
    'SELECT * FROM todos ORDER BY created_at DESC'
  );
  return Response.json(result.rows);
}

export async function POST(request) {
  const { title, due_date } = await request.json();
  const result = await pool.query(
    'INSERT INTO todos (title, due_date) VALUES ($1, $2) RETURNING *',
    [title, due_date || null]
  );
  return Response.json(result.rows[0], { status: 201 });
}