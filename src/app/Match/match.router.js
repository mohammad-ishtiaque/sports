const express = require('express');
const matchesController = require('./match.controller');  

const router = express.Router();

router.get('/upcoming', matchesController.getUpcomingMatches);
router.get('/', matchesController.getAllMatches);
router.get('/:id', matchesController.getMatchById);
router.post('/', matchesController.createMatch);

module.exports = router;