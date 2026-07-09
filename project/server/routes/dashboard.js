import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get dashboard statistics
router.get('/', async (req, res) => {
  try {
    // Get total books count
    const [totalBooksResult] = await pool.query('SELECT COUNT(*) as count FROM books');
    const totalBooks = totalBooksResult[0].count;
    
    // Get total members count
    const [totalMembersResult] = await pool.query('SELECT COUNT(*) as count FROM members');
    const totalMembers = totalMembersResult[0].count;
    
    // Get borrowed books count
    const [borrowedBooksResult] = await pool.query(`
      SELECT COUNT(*) as count FROM borrowings WHERE status = 'borrowed'
    `);
    const borrowedBooks = borrowedBooksResult[0].count;
    
    // Get overdue books count
    const [overdueBooksResult] = await pool.query(`
      SELECT COUNT(*) as count FROM borrowings WHERE status = 'overdue'
    `);
    const overdueBooks = overdueBooksResult[0].count;
    
    // Get category distribution
    const [categoriesDistribution] = await pool.query(`
      SELECT c.name, COUNT(b.id) as book_count
      FROM categories c
      LEFT JOIN books b ON c.id = b.category_id
      GROUP BY c.id
      ORDER BY book_count DESC
    `);
    
    // Get recent borrowings
    const [recentBorrowings] = await pool.query(`
      SELECT b.id, b.borrow_date, b.due_date, b.status,
        bk.title as book_title,
        CONCAT(m.first_name, ' ', m.last_name) as member_name
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      JOIN members m ON b.member_id = m.id
      ORDER BY b.borrow_date DESC
      LIMIT 5
    `);
    
    // Get popular books
    const [popularBooks] = await pool.query(`
      SELECT b.title, b.author, COUNT(br.id) as borrow_count
      FROM books b
      JOIN borrowings br ON b.id = br.book_id
      GROUP BY b.id
      ORDER BY borrow_count DESC
      LIMIT 5
    `);
    
    res.json({
      totalBooks,
      totalMembers,
      borrowedBooks,
      overdueBooks,
      categoriesDistribution,
      recentBorrowings,
      popularBooks
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ message: 'Error fetching dashboard data', error: error.message });
  }
});

export default router;