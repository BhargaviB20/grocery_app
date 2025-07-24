const express = require('express');
const { addItem, getItems, deleteItem, updateItem, getPurchaseHistory } = require('../controllers/groceryController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, addItem);
router.get('/', auth, getItems);
router.get('/history', auth, getPurchaseHistory);
router.delete('/:id', auth, deleteItem);
router.put('/:id', auth, updateItem);

module.exports = router;
