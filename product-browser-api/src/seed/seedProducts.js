require("dotenv").config();

const pool = require("../config/db");
const { faker } = require("@faker-js/faker");

const TOTAL_PRODUCTS = 200000;
const BATCH_SIZE = 1000;

const categories = [
  "Electronics",
  "Books",
  "Fashion",
  "Sports",
  "Home",
  "Beauty",
];

function getRandomCategory() {
  return categories[Math.floor(Math.random() * categories.length)];
}

async function seedProducts() {
  try {
    console.log("🚀 Starting product seed...");

    for (
      let batchStart = 0;
      batchStart < TOTAL_PRODUCTS;
      batchStart += BATCH_SIZE
    ) {
      const values = [];
      const placeholders = [];

      for (let i = 0; i < BATCH_SIZE; i++) {
        const name = faker.commerce.productName();

        const category = getRandomCategory();

        const price = faker.number.float({
          min: 100,
          max: 100000,
          fractionDigits: 2,
        });

        const createdAt = faker.date.past();

        const updatedAt = faker.date.between({
          from: createdAt,
          to: new Date(),
        });

        values.push(
          name,
          category,
          price,
          createdAt,
          updatedAt
        );

        const baseIndex = i * 5;

        placeholders.push(
          `($${baseIndex + 1},
            $${baseIndex + 2},
            $${baseIndex + 3},
            $${baseIndex + 4},
            $${baseIndex + 5})`
        );
      }

      const query = `
        INSERT INTO products
        (name, category, price, created_at, updated_at)
        VALUES
        ${placeholders.join(",")}
      `;

      await pool.query(query, values);

      console.log(
        `✅ Inserted ${Math.min(
          batchStart + BATCH_SIZE,
          TOTAL_PRODUCTS
        )} products`
      );
    }

    console.log("🎉 Seeding completed successfully!");

    const result = await pool.query(
      "SELECT COUNT(*) FROM products"
    );

    console.log(
      `📦 Total Products in DB: ${result.rows[0].count}`
    );

    await pool.end();
  } catch (error) {
    console.error("❌ Seed Error:", error);
    process.exit(1);
  }
}

seedProducts();