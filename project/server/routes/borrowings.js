import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get all borrowings
router.get('/', async (req, res) => {
  try {
    const [borrowings] = await pool.query(`
      SELECT b.*, 
        bk.title as book_title, 
        bk.author as book_author,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      ORDER BY b.borrow_date DESC
    `);
    
    res.json(borrowings);
  } catch (error) {
    console.error('Error fetching borrowings:', error);
    res.status(500).json({ message: 'Error fetching borrowings', error: error.message });
  }
});

// Get borrowings by status
router.get('/status/:status', async (req, res) => {
  try {
    const [borrowings] = await pool.query(`
      SELECT b.*, 
        bk.title as book_title, 
        bk.author as book_author,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      WHERE b.status = ?
      ORDER BY b.borrow_date DESC
    `, [req.params.status]);
    
    res.json(borrowings);
  } catch (error) {
    console.error('Error fetching borrowings by status:', error);
    res.status(500).json({ message: 'Error fetching borrowings', error: error.message });
  }
});

// Get a single borrowing by ID
router.get('/:id', async (req, res) => {
  try {
    const [borrowings] = await pool.query(`
      SELECT b.*, 
        bk.title as book_title, 
        bk.author as book_author,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      WHERE b.id = ?
    `, [req.params.id]);
    
    if (borrowings.length === 0) {
      return res.status(404).json({ message: 'Borrowing record not found' });
    }
    
    res.json(borrowings[0]);
  } catch (error) {
    console.error('Error fetching borrowing:', error);
    res.status(500).json({ message: 'Error fetching borrowing', error: error.message });
  }
});

// Create a new borrowing (check out a book)
router.post('/', async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const { book_id, member_id, borrow_date, due_date } = req.body;
    
    if (!book_id || !member_id || !borrow_date || !due_date) {
      await connection.rollback();
      connection.release();
      return res.status(400).json({ message: 'Book ID, member ID, borrow date, and due date are required' });
    }
    
    // Check if book exists and is available
    const [books] = await connection.query('SELECT * FROM books WHERE id = ?', [book_id]);
    
    if (books.length === 0) {
      await connection.rollback();
      connection.release();
      return res.status(404).json({ message: 'Book not found' });
    }
    
    if (books[0].available_copies <= 0) {
      await connection.rollback();
      connection.release();
      return res.status(400).json({ message: 'Book is not available for borrowing' });
    }
    
    // Check if member exists
    const [members] = await connection.query('SELECT * FROM members WHERE id = ?', [member_id]);
    
    if (members.length === 0) {
      await connection.rollback();
      connection.release();
      return res.status(404).json({ message: 'Member not found' });
    }
    
    // Create borrowing record
    const [result] = await connection.query(`
      INSERT INTO borrowings (book_id, member_id, borrow_date, due_date, status)
      VALUES (?, ?, ?, ?, 'borrowed')
    `, [book_id, member_id, borrow_date, due_date]);
    
    // Update book's available copies
    await connection.query(`
      UPDATE books 
      SET available_copies = available_copies - 1
      WHERE id = ?
    `, [book_id]);
    
    await connection.commit();
    
    // Get the created borrowing record
    const [newBorrowing] = await connection.query(`
      SELECT b.*, 
        bk.title as book_title, 
        bk.author as book_author,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      WHERE b.id = ?
    `, [result.insertId]);
    
    connection.release();
    res.status(201).json(newBorrowing[0]);
  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error('Error creating borrowing:', error);
    res.status(500).json({ message: 'Error creating borrowing', error: error.message });
  }
});

// Return a book
router.patch('/:id/return', async (req, res) => {
  const connection = await pool.getConnection();
  
  try {
    await connection.beginTransaction();
    
    const { return_date } = req.body;
    
    if (!return_date) {
      await connection.rollback();
      connection.release();
      return res.status(400).json({ message: 'Return date is required' });
    }
    
    // Check if borrowing exists and is not already returned
    const [borrowings] = await connection.query(`
      SELECT * FROM borrowings WHERE id = ?
    `, [req.params.id]);
    
    if (borrowings.length === 0) {
      await connection.rollback();
      connection.release();
      return res.status(404).json({ message: 'Borrowing record not found' });
    }
    
    if (borrowings[0].status === 'returned') {
      await connection.rollback();
      connection.release();
      return res.status(400).json({ message: 'Book has already been returned' });
    }
    
    // Update borrowing status
    await connection.query(`
      UPDATE borrowings 
      SET return_date = ?, status = 'returned'
      WHERE id = ?
    `, [return_date, req.params.id]);
    
    // Update book's available copies
    await connection.query(`
      UPDATE books 
      SET available_copies = available_copies + 1
      WHERE id = ?
    `, [borrowings[0].book_id]);
    
    await connection.commit();
    
    // Get the updated borrowing record
    const [updatedBorrowing] = await connection.query(`
      SELECT b.*, 
        bk.title as book_title, 
        bk.author as book_author,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      WHERE b.id = ?
    `, [req.params.id]);
    
    connection.release();
    res.json(updatedBorrowing[0]);
  } catch (error) {
    await connection.rollback();
    connection.release();
    console.error('Error returning book:', error);
    res.status(500).json({ message: 'Error returning book', error: error.message });
  }
});

// Update borrowing due date
router.patch('/:id/extend', async (req, res) => {
  try {
    const { new_due_date } = req.body;
    
    if (!new_due_date) {
      return res.status(400).json({ message: 'New due date is required' });
    }
    
    // Check if borrowing exists and is not already returned
    const [borrowings] = await pool.query('SELECT * FROM borrowings WHERE id = ?', [req.params.id]);
    
    if (borrowings.length === 0) {
      return res.status(404).json({ message: 'Borrowing record not found' });
    }
    
    if (borrowings[0].status === 'returned') {
      return res.status(400).json({ message: 'Cannot extend due date for a returned book' });
    }
    
    // Update due date
    await pool.query('UPDATE borrowings SET due_date = ? WHERE id = ?', [new_due_date, req.params.id]);
    
    // Get the updated borrowing record
    const [updatedBorrowing] = await pool.query(`
      SELECT b.*, 
        bk.title as book_title, 
        bk.author as book_author,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      WHERE b.id = ?
    `, [req.params.id]);
    
    res.json(updatedBorrowing[0]);
  } catch (error) {
    console.error('Error extending due date:', error);
    res.status(500).json({ message: 'Error extending due date', error: error.message });
  }
});

// Check for overdue books and update their status
router.post('/check-overdue', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    
    await pool.query(`
      UPDATE borrowings 
      SET status = 'overdue' 
      WHERE status = 'borrowed' AND due_date < ? AND return_date IS NULL
    `, [today]);
    
    // Get count of updated records
    const [result] = await pool.query(`
      SELECT COUNT(*) as count 
      FROM borrowings 
      WHERE status = 'overdue' AND due_date < ? AND return_date IS NULL
    `, [today]);
    
    res.json({ 
      message: 'Overdue status updated', 
      overdue_count: result[0].count 
    });
  } catch (error) {
    console.error('Error checking overdue books:', error);
    res.status(500).json({ message: 'Error checking overdue books', error: error.message });
  }
});

export default router;