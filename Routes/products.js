const express = require("express");
const router = express.Router();

const {getAllProducts, getAllProductsTestinng} = require("../Controllers/products");

router.route("/").get(getAllProducts);
router.route("/testing").get(getAllProductsTestinng);

module.exports = router;