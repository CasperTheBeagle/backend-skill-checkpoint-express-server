import pool from '../database/connection.mjs';

export const createQuestion = async (req, res, next) => {
  try {
    const { title, description, category } = req.body;

    // Validation
    if (!title || !category) {
      throw new Error('Invalid request data');
    }

    if (title.length > 255) {
      throw new Error('Title too long');
    }

    const query = `
      INSERT INTO questions (title, description, category)
      VALUES ($1, $2, $3)
      RETURNING id, title, description, category, created_at, updated_at
    `;
    
    const values = [title, description, category];
    const result = await pool.query(query, values);

    res.status(201).json({ message: 'Question created successfully.' });
  } catch (error) {
    next(error);
  }
};

export const getAllQuestions = async (req, res, next) => {
  try {
    const query = `
      SELECT id, title, description, category, created_at, updated_at
      FROM questions
      ORDER BY created_at DESC
    `;
    
    const result = await pool.query(query);
    res.status(200).json({ data: result.rows });
  } catch (error) {
    next(error);
  }
};

export const getQuestionById = async (req, res, next) => {
  try {
    const { questionId } = req.params;
    
    const query = `
      SELECT id, title, description, category, created_at, updated_at
      FROM questions
      WHERE id = $1
    `;
    
    const result = await pool.query(query, [questionId]);
    
    if (result.rows.length === 0) {
      throw new Error('Question not found');
    }
    
    res.status(200).json({ data: result.rows[0] });
  } catch (error) {
    next(error);
  }
};

export const updateQuestion = async (req, res, next) => {
  try {
    const { questionId } = req.params;
    const { title, description, category } = req.body;

    // Validation
    if (!title && !description && !category) {
      throw new Error('Invalid request data');
    }

    if (title && title.length > 255) {
      throw new Error('Title too long');
    }

    const updates = [];
    const values = [];
    let paramIndex = 1;

    if (title) {
      updates.push(`title = $${paramIndex++}`);
      values.push(title);
    }
    if (description !== undefined) {
      updates.push(`description = $${paramIndex++}`);
      values.push(description);
    }
    if (category) {
      updates.push(`category = $${paramIndex++}`);
      values.push(category);
    }

    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(questionId);

    const query = `
      UPDATE questions
      SET ${updates.join(', ')}
      WHERE id = $${paramIndex}
    `;
    
    const result = await pool.query(query, values);
    
    if (result.rowCount === 0) {
      throw new Error('Question not found');
    }
    
    res.status(200).json({ message: 'Question updated successfully.' });
  } catch (error) {
    next(error);
  }
};

export const deleteQuestion = async (req, res, next) => {
  try {
    const { questionId } = req.params;
    
    const query = 'DELETE FROM questions WHERE id = $1';
    const result = await pool.query(query, [questionId]);
    
    if (result.rowCount === 0) {
      throw new Error('Question not found');
    }
    
    res.status(200).json({ message: 'Question post has been deleted successfully.' });
  } catch (error) {
    next(error);
  }
};

export const searchQuestions = async (req, res, next) => {
  try {
    const { title, category } = req.query;

    if (!title && !category) {
      throw new Error('Invalid search parameters');
    }

    const conditions = [];
    const values = [];
    let paramIndex = 1;

    if (title) {
      conditions.push(`title ILIKE $${paramIndex++}`);
      values.push(`%${title}%`);
    }
    if (category) {
      conditions.push(`category = $${paramIndex++}`);
      values.push(category);
    }

    const query = `
      SELECT id, title, description, category, created_at
      FROM questions
      WHERE ${conditions.join(' AND ')}
      ORDER BY created_at DESC
    `;
    
    const result = await pool.query(query, values);
    res.status(200).json({ data: result.rows });
  } catch (error) {
    next(error);
  }
};

export const voteOnQuestion = async (req, res, next) => {
  try {
    const { questionId } = req.params;
    const { vote } = req.body;

    // Validation
    if (vote !== 1 && vote !== -1) {
      throw new Error('Invalid vote value');
    }

    // Check if question exists
    const questionQuery = 'SELECT id FROM questions WHERE id = $1';
    const questionResult = await pool.query(questionQuery, [questionId]);
    
    if (questionResult.rows.length === 0) {
      throw new Error('Question not found');
    }

    // Insert vote
    const voteQuery = `
      INSERT INTO question_votes (question_id, vote_value)
      VALUES ($1, $2)
    `;
    
    await pool.query(voteQuery, [questionId, vote]);
    
    res.status(200).json({ message: 'Vote recorded successfully.' });
  } catch (error) {
    next(error);
  }
};
