import pool from '../database/connection.mjs';

export const createAnswer = async (req, res, next) => {
  try {
    const { questionId } = req.params;
    const { content } = req.body;

    // Validation
    if (!content) {
      throw new Error('Invalid request data');
    }

    if (content.length > 300) {
      throw new Error('Content too long');
    }

    // Check if question exists
    const questionQuery = 'SELECT id FROM questions WHERE id = $1';
    const questionResult = await pool.query(questionQuery, [questionId]);
    
    if (questionResult.rows.length === 0) {
      throw new Error('Question not found');
    }

    const query = `
      INSERT INTO answers (content, question_id)
      VALUES ($1, $2)
      RETURNING id, content, question_id, created_at
    `;
    
    const values = [content, questionId];
    await pool.query(query, values);

    res.status(201).json({ message: 'Answer created successfully.' });
  } catch (error) {
    next(error);
  }
};

export const getAnswersByQuestionId = async (req, res, next) => {
  try {
    const { questionId } = req.params;

    // Check if question exists
    const questionQuery = 'SELECT id FROM questions WHERE id = $1';
    const questionResult = await pool.query(questionQuery, [questionId]);
    
    if (questionResult.rows.length === 0) {
      throw new Error('Question not found');
    }

    const query = `
      SELECT id, content, question_id, created_at
      FROM answers
      WHERE question_id = $1
      ORDER BY created_at ASC
    `;
    
    const result = await pool.query(query, [questionId]);
    res.status(200).json({ data: result.rows });
  } catch (error) {
    next(error);
  }
};

export const deleteAnswersByQuestionId = async (req, res, next) => {
  try {
    const { questionId } = req.params;

    // Check if question exists
    const questionQuery = 'SELECT id FROM questions WHERE id = $1';
    const questionResult = await pool.query(questionQuery, [questionId]);
    
    if (questionResult.rows.length === 0) {
      throw new Error('Question not found');
    }

    const query = 'DELETE FROM answers WHERE question_id = $1';
    await pool.query(query, [questionId]);
    
    res.status(200).json({ message: 'All answers deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

export const voteOnAnswer = async (req, res, next) => {
  try {
    const { answerId } = req.params;
    const { vote } = req.body;

    // Validation
    if (vote !== 1 && vote !== -1) {
      throw new Error('Invalid vote value');
    }

    // Check if answer exists
    const answerQuery = 'SELECT id FROM answers WHERE id = $1';
    const answerResult = await pool.query(answerQuery, [answerId]);
    
    if (answerResult.rows.length === 0) {
      throw new Error('Answer not found');
    }

    // Insert vote
    const voteQuery = `
      INSERT INTO answer_votes (answer_id, vote_value)
      VALUES ($1, $2)
    `;
    
    await pool.query(voteQuery, [answerId, vote]);
    
    res.status(200).json({ message: 'Vote recorded successfully.' });
  } catch (error) {
    next(error);
  }
};
