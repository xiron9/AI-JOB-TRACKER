const express = require('express');
const router = express.Router();
const { analyzeJD, generateInterviewQuestions } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // Secure all AI endpoints

router.post('/analyze-jd', analyzeJD);
router.post('/interview-questions', generateInterviewQuestions);

module.exports = router;
