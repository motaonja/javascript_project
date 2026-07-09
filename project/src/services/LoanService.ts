import api from './api'
import type { Loan } from '../types'

const BASE_URL = '/api/loans'

export default {
  // Get all loans with optional search params
  getAll: async (params = {}): Promise<Loan[]> => {
    const response = await api.get(BASE_URL, { params })
    return response.data
  },
  
  // Get a single loan by ID
  getById: async (id: string): Promise<Loan> => {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
  },
  
  // Create a new loan
  create: async (loan: Partial<Loan>): Promise<Loan> => {
    const response = await api.post(BASE_URL, loan)
    return response.data
  },
  
  // Update an existing loan
  update: async (id: string, loan: Partial<Loan>): Promise<Loan> => {
    const response = await api.put(`${BASE_URL}/${id}`, loan)
    return response.data
  },
  
  // Delete a loan
  delete: async (id: string): Promise<void> => {
    await api.delete(`${BASE_URL}/${id}`)
  },
  
  // Return a book (mark loan as returned)
  returnBook: async (id: string): Promise<Loan> => {
    const response = await api.patch(`${BASE_URL}/${id}/return`)
    return response.data
  },
  
  // Get loans by user ID
  getByUser: async (userId: string): Promise<Loan[]> => {
    const response = await api.get(`${BASE_URL}/user/${userId}`)
    return response.data
  },
  
  // Get loans by book ID
  getByBook: async (bookId: string): Promise<Loan[]> => {
    const response = await api.get(`${BASE_URL}/book/${bookId}`)
    return response.data
  }
}