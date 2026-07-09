import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get all books
router.get('/', async (req, res) => {
  try {
    const [books] = await pool.query(`
      SELECT b.*, c.name as category_name 
      FROM books b 
      LEFT JOIN categories c ON b.category_id = c.id
      ORDER BY b.title
    `);
    res.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ message: 'Error fetching books', error: error.message });
  }
});

// Get a single book by ID
router.get('/:id', async (req, res) => {
  try {
    const [books] = await pool.query(`
      SELECT b.*, c.name as category_name 
      FROM books b 
      LEFT JOIN categories c ON b.category_id = c.id 
      WHERE b.id = ?
    `, [req.params.id]);
    
    if (books.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    res.json(books[0]);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ message: 'Error fetching book', error: error.message });
  }
});

// Create a new book
router.post('/', async (req, res) => {
  try {
    const { 
      title, 
      author, 
      isbn, 
      publication_year, 
      publisher, 
      category_id, 
      total_copies 
    } = req.body;
    
    if (!title || !author) {
      return res.status(400).json({ message: 'Title and author are required' });
    }
    
    const [result] = await pool.query(`
      INSERT INTO books 
        (title, author, isbn, publication_year, publisher, category_id, total_copies, available_copies) 
      VALUES 
        (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      title, 
      author, 
      isbn || null, 
      publication_year || null, 
      publisher || null, 
      category_id || null, 
      total_copies || 1, 
      total_copies || 1
    ]);
    
    const [newBook] = await pool.query('SELECT * FROM books WHERE id = ?', [result.insertId]);
    res.status(201).json(newBook[0]);
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({ message: 'Error creating book', error: error.message });
  }
});

// Update a book
router.put('/:id', async (req, res) => {
  try {
    const { 
      title, 
      author, 
      isbn, 
      publication_year, 
      publisher, 
      category_id, 
      total_copies 
    } = req.body;
    
    if (!title || !author) {
      return res.status(400).json({ message: 'Title and author are required' });
    }
    
    const [book] = await pool.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    if (book.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    // Calculate new available copies based on borrowed books
    const available_copies = Math.max(0, total_copies - (book[0].total_copies - book[0].available_copies));
    
    await pool.query(`
      UPDATE books SET 
        title = ?, 
        author = ?, 
        isbn = ?, 
        publication_year = ?, 
        publisher = ?, 
        category_id = ?, 
        total_copies = ?, 
        available_copies = ? 
      WHERE id = ?
    `, [
      title, 
      author, 
      isbn || null, 
      publication_year || null, 
      publisher || null, 
      category_id || null, 
      total_copies || 1, 
      available_copies,
      req.params.id
    ]);
    
    const [updatedBook] = await pool.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    res.json(updatedBook[0]);
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ message: 'Error updating book', error: error.message });
  }
});

// Delete a book
router.delete('/:id', async (req, res) => {
  try {
    const [book] = await pool.query('SELECT * FROM books WHERE id = ?', [req.params.id]);
    
    if (book.length === 0) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    // Check if book is currently borrowed
    const [borrowings] = await pool.query(`
      SELECT * FROM borrowings 
      WHERE book_id = ? AND status = 'borrowed'
    `, [req.params.id]);
    
    if (borrowings.length > 0) {
      return res.status(400).json({ message: 'Cannot delete a book that is currently borrowed' });
    }
    
    await pool.query('DELETE FROM books WHERE id = ?', [req.params.id]);
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ message: 'Error deleting book', error: error.message });
  }
});

// Search books
router.get('/search/:query', async (req, res) => {
  try {
    const query = `%${req.params.query}%`;
    const [books] = await pool.query(`
      SELECT b.*, c.name as category_name 
      FROM books b 
      LEFT JOIN categories c ON b.category_id = c.id 
      WHERE b.title LIKE ? OR b.author LIKE ? OR b.isbn LIKE ?
      ORDER BY b.title
    `, [query, query, query]);
    
    res.json(books);
  } catch (error) {
    console.error('Error searching books:', error);
    res.status(500).json({ message: 'Error searching books', error: error.message });
  }
});

export default router;