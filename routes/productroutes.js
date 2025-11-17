const express = require('express');
const router = express.Router();
const { getProducts, addProduct,updateProduct, deleteProduct,getProductImages, getProductById } = require('../controllers/productController');


router.get('/', getProducts);
router.post('/', addProduct);
router.put('/:id', updateProduct);  
router.delete('/:id', deleteProduct);
router.get('/images', getProductImages);
router.get('/:id', getProductById);


module.exports = router;
