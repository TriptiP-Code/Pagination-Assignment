const express = require("express");

const {
  getProductsController,
} = require("../controllers/productController");

const router = express.Router();

router.get(
  "/products",
  getProductsController
);

router.get("/health", (req,res)=>{
   res.json({
      status:"ok"
   });
});

module.exports = router;