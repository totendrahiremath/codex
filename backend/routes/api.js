const express = require('express');
const router = express.Router();
const apiController = require('../controllers/apiController');

// Example routes
router.get('/data', apiController.getData);
router.post('/data', apiController.createData);
router.put('/data/:id', apiController.updateData);
router.delete('/data/:id', apiController.deleteData);

module.exports = router;