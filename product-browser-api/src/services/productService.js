const pool = require("../config/db");

const {
  encodeCursor,
  decodeCursor,
} = require("../utils/cursor");

async function getProducts({
  limit = 20,
  category,
  cursor,
}) {
  limit = Number(limit);

  let query = `
    SELECT *
    FROM products
  `;

  const values = [];

  const conditions = [];

  if (category) {
    values.push(category);

    conditions.push(
      `category = $${values.length}`
    );
  }

  if (cursor) {
    const decoded = decodeCursor(cursor);

    values.push(decoded.updatedAt);

    const updatedAtIndex = values.length;

    values.push(decoded.id);

    const idIndex = values.length;

    conditions.push(
      `(updated_at, id) < ($${updatedAtIndex}, $${idIndex})`
    );
  }

  if (conditions.length > 0) {
    query += `
      WHERE ${conditions.join(" AND ")}
    `;
  }

  values.push(limit);

  query += `
    ORDER BY updated_at DESC, id DESC
    LIMIT $${values.length}
  `;

  const result = await pool.query(
    query,
    values
  );

  const products = result.rows;

  let nextCursor = null;

  if (products.length > 0) {
    const lastProduct =
      products[products.length - 1];

    nextCursor = encodeCursor(
      lastProduct.updated_at,
      lastProduct.id
    );
  }

  return {
    items: products,
    nextCursor,
  };
}

module.exports = {
  getProducts,
};