import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get all members
router.get('/', async (req, res) => {
  try {
    const [members] = await pool.query('SELECT * FROM members ORDER BY last_name, first_name');
    res.json(members);
  } catch (error) {
    console.error('Error fetching members:', error);
    res.status(500).json({ message: 'Error fetching members', error: error.message });
  }
});

// Get a single member by ID
router.get('/:id', async (req, res) => {
  try {
    const [members] = await pool.query('SELECT * FROM members WHERE id = ?', [req.params.id]);
    
    if (members.length === 0) {
      return res.status(404).json({ message: 'Member not found' });
    }
    
    res.json(members[0]);
  } catch (error) {
    console.error('Error fetching member:', error);
    res.status(500).json({ message: 'Error fetching member', error: error.message });
  }
});

// Create a new member
router.post('/', async (req, res) => {
  try {
    const { first_name, last_name, email, phone, address } = req.body;
    
    if (!first_name || !last_name) {
      return res.status(400).json({ message: 'First name and last name are required' });
    }
    
    const [result] = await pool.query(`
      INSERT INTO members (first_name, last_name, email, phone, address) 
      VALUES (?, ?, ?, ?, ?)
    `, [first_name, last_name, email || null, phone || null, address || null]);
    
    const [newMember] = await pool.query('SELECT * FROM members WHERE id = ?', [result.insertId]);
    res.status(201).json(newMember[0]);
  } catch (error) {
    console.error('Error creating member:', error);
    res.status(500).json({ message: 'Error creating member', error: error.message });
  }
});

// Update a member
router.put('/:id', async (req, res) => {
  try {
    const { first_name, last_name, email, phone, address } = req.body;
    
    if (!first_name || !last_name) {
      return res.status(400).json({ message: 'First name and last name are required' });
    }
    
    const [member] = await pool.query('SELECT * FROM members WHERE id = ?', [req.params.id]);
    
    if (member.length === 0) {
      return res.status(404).json({ message: 'Member not found' });
    }
    
    await pool.query(`
      UPDATE members 
      SET first_name = ?, last_name = ?, email = ?, phone = ?, address = ? 
      WHERE id = ?
    `, [first_name, last_name, email || null, phone || null, address || null, req.params.id]);
    
    const [updatedMember] = await pool.query('SELECT * FROM members WHERE id = ?', [req.params.id]);
    res.json(updatedMember[0]);
  } catch (error) {
    console.error('Error updating member:', error);
    res.status(500).json({ message: 'Error updating member', error: error.message });
  }
});

// Delete a member
router.delete('/:id', async (req, res) => {
  try {
    const [member] = await pool.query('SELECT * FROM members WHERE id = ?', [req.params.id]);
    
    if (member.length === 0) {
      return res.status(404).json({ message: 'Member not found' });
    }
    
    // Check if member has active borrowings
    const [borrowings] = await pool.query(`
      SELECT COUNT(*) as count 
      FROM borrowings 
      WHERE member_id = ? AND status = 'borrowed'
    `, [req.params.id]);
    
    if (borrowings[0].count > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete member with active borrowings. Ensure all books are returned first.' 
      });
    }
    
    await pool.query('DELETE FROM members WHERE id = ?', [req.params.id]);
    res.json({ message: 'Member deleted successfully' });
  } catch (error) {
    console.error('Error deleting member:', error);
    res.status(500).json({ message: 'Error deleting member', error: error.message });
  }
});

// Get member's borrowing history
router.get('/:id/borrowings', async (req, res) => {
  try {
    const [borrowings] = await pool.query(`
      SELECT b.*, bk.title as book_title, bk.author as book_author
      FROM borrowings b
      JOIN books bk ON b.book_id = bk.id
      WHERE b.member_id = ?
      ORDER BY b.borrow_date DESC
    `, [req.params.id]);
    
    res.json(borrowings);
  } catch (error) {
    console.error('Error fetching member borrowings:', error);
    res.status(500).json({ message: 'Error fetching member borrowings', error: error.message });
  }
});

export default router;