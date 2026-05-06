 import pool from '@/lib/db';

export async function PATCH(request, { params }) {
  const body = await request.json();
  const fields = [];
  const values = [];
  let i = 1;

  if ('completed' in body) { fields.push(`completed = $${i++}`); values.push(body.completed); }
  if ('due_date' in body) { fields.push(`due_date = $${i++}`); values.push(body.due_date ?? null); }

  values.push(params.id);
  const result = await pool.query(
    `UPDATE todos SET ${fields.join(', ')} WHERE id = $${i} RETURNING *`,
    values
  );
  return Response.json(result.rows[0]);
}

export async function DELETE(request, { params }) {
  await pool.query('DELETE FROM todos WHERE id = $1', [params.id]);
  return Response.json({ message: 'Deleted' });
}
