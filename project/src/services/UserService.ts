import api from './api'
import type { User } from '../types'

const BASE_URL = '/api/users'

export default {
  // Get all users with optional search params
  getAll: async (params = {}): Promise<User[]> => {
    const response = await api.get(BASE_URL, { params })
    return response.data
  },
  
  // Get a single user by ID
  getById: async (id: string): Promise<User> => {
    const response = await api.get(`${BASE_URL}/${id}`)
    return response.data
  },
  
  // Create a new user
  create: async (user: Partial<User>): Promise<User> => {
    const response = await api.post(`${BASE_URL}/register`, user)
    return response.data
  },
  
  // Update an existing user
  update: async (id: string, user: Partial<User>): Promise<User> => {
    const response = await api.put(`${BASE_URL}/${id}`, user)
    return response.data
  },
  
  // Delete a user
  delete: async (id: string): Promise<void> => {
    await api.delete(`${BASE_URL}/${id}`)
  },
  
  // Search users
  search: async (query: string): Promise<User[]> => {
    const response = await api.get(`${BASE_URL}/search`, { params: { query } })
    return response.data
  }
}