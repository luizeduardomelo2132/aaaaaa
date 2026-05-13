const express = require('express');
const router = express.Router();
const amaralController = require('../controllers/amaralController');

router.post('/', amaralController.create);
router.get('/', amaralController.getAll);
router.get('/:id', amaralController.getById);
router.put('/:id', amaralController.update);
router.delete('/:id', amaralController.delete);

module.exports = router;