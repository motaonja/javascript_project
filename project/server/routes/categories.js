import express from 'express';
import pool from '../config/database.js';

const router = express.Router();

// Get all categories
router.get('/', async (req, res) => {
  try {
    const [categories] = await pool.query('SELECT * FROM categories ORDER BY name');
    res.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ message: 'Error fetching categories', error: error.message });
  }
});

// Get a single category by ID
router.get('/:id', async (req, res) => {
  try {
    const [categories] = await pool.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    
    if (categories.length === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    res.json(categories[0]);
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({ message: 'Error fetching category', error: error.message });
  }
});

// Create a new category
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }
    
    const [result] = await pool.query(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description || null]
    );
    
    const [newCategory] = await pool.query('SELECT * FROM categories WHERE id = ?', [result.insertId]);
    res.status(201).json(newCategory[0]);
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ message: 'Error creating category', error: error.message });
  }
});

// Update a category
router.put('/:id', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Category name is required' });
    }
    
    const [category] = await pool.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    if (category.length === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    await pool.query(
      'UPDATE categories SET name = ?, description = ? WHERE id = ?',
      [name, description || null, req.params.id]
    );
    
    const [updatedCategory] = await pool.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    res.json(updatedCategory[0]);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ message: 'Error updating category', error: error.message });
  }
});

// Delete a category
router.delete('/:id', async (req, res) => {
  try {
    const [category] = await pool.query('SELECT * FROM categories WHERE id = ?', [req.params.id]);
    
    if (category.length === 0) {
      return res.status(404).json({ message: 'Category not found' });
    }
    
    // Check if category is being used by any books
    const [books] = await pool.query('SELECT COUNT(*) as count FROM books WHERE category_id = ?', [req.params.id]);
    
    if (books[0].count > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete category that has books. Update the books to use a different category first.' 
      });
    }
    
    await pool.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ message: 'Error deleting category', error: error.message });
  }
});

export default router;