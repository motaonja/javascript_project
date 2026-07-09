import api from './api'
import type { Book } from '../types'

const BASE_URL = '/api/books'

export default {
  // Get all books with optional search params
  getAll: async (params = {}): Promise<Book[]> => {
    const response = await api.get(BASE_URL, { params })
    return response.data
  },
  
  // Get a single book by ID
  getById: async (id: string): Promise<Book> => {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
  },
  
  // Create a new book
  create: async (book: Partial<Book>): Promise<Book> => {
    const response = await api.post(BASE_URL, book)
    return response.data
  },
  
  // Update an existing book
  update: async (id: string, book: Partial<Book>): Promise<Book> => {
    const response = await api.put(`${BASE_URL}/${id}`, book)
    return response.data
  },
  
  // Delete a book
  delete: async (id: string): Promise<void> => {
    await api.delete(`${BASE_URL}/${id}`)
  },
  
  // Search books
  search: async (query: string): Promise<Book[]> => {
    const response = await api.get(`${BASE_URL}/search`, { params: { query } })
    return response.data
  }
}