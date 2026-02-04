import express from 'express';
import {
  createAnswer,
  getAnswersByQuestionId,
  deleteAnswersByQuestionId,
  voteOnAnswer
} from '../controllers/answerController.mjs';

const router = express.Router();

// Answer operations (nested under questions)
router.post('/questions/:questionId/answers', createAnswer);
router.get('/questions/:questionId/answers', getAnswersByQuestionId);
router.delete('/questions/:questionId/answers', deleteAnswersByQuestionId);

// Individual answer voting
router.post('/answers/:answerId/vote', voteOnAnswer);

export default router;
