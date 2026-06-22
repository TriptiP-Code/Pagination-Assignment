const {
  getProducts,
} = require("../services/productService");

async function getProductsController(
  req,
  res
) {
  try {
    const {
      limit,
      category,
      cursor,
    } = req.query;

    const data = await getProducts({
      limit,
      category,
      cursor,
    });

    return res.status(200).json(data);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
}

module.exports = {
  getProductsController,
};