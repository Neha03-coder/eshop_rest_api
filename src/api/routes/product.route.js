const express = require('express');
const router = express.Router();
const {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    createProduct
} = require('../controllers/product.controller');

router
    .route('/')
    .get(getAllProducts)
    .post(createProduct);

router
    .route('/:id')
    .get(getProductById);

router
    .route('/category/:category')
    .get(getProductsByCategory);


module.exports = router;