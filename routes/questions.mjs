import express from 'express';
import {
  createQuestion,
  getAllQuestions,
  getQuestionById,
  updateQuestion,
  deleteQuestion,
  searchQuestions,
  voteOnQuestion
} from '../controllers/questionController.mjs';

const router = express.Router();

// Question CRUD operations
router.post('/', createQuestion);
router.get('/', getAllQuestions);
router.get('/search', searchQuestions);
router.get('/:questionId', getQuestionById);
router.put('/:questionId', updateQuestion);
router.delete('/:questionId', deleteQuestion);

// Voting
router.post('/:questionId/vote', voteOnQuestion);

export default router;
