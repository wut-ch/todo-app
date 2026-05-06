 import pool from '@/lib/db';

export async function PATCH(request, { params }) {
  const { completed } = await request.json();
  const result = await pool.query(
    'UPDATE todos SET completed = $1 WHERE id = $2 RETURNING *',
    [completed, params.id]
  );
  return Response.json(result.rows[0]);
}

export async function DELETE(request, { params }) {
  await pool.query('DELETE FROM todos WHERE id = $1', [params.id]);
  return Response.json({ message: 'Deleted' });
}
