const express = require('express');
const router = express.Router();

const {getItems, createItem, deleteItem, updateItem, getItem} = require('../controllers/itemController');

router.route('/').get(getItems).post(createItem);
router.route('/:id').delete(deleteItem);
router.route('/:id').patch(updateItem);
router.route('/:id').get(getItem);

module.exports = router;

