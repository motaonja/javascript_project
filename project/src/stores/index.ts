import { defineStore } from 'pinia';
import axios from 'axios';

// Base API URL
const API_URL = 'http://localhost:3000/api';

// Books Store
export const useBooksStore = defineStore('books', {
  state: () => ({
    books: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchBooks() {
      this.loading = true;
      try {
        const response = await axios.get(`${API_URL}/books`);
        this.books = response.data;
        this.error = null;
      } catch (error) {
        this.error = 'Failed to fetch books';
        console.error('Error fetching books:', error);
      } finally {
        this.loading = false;
      }
    },
    async getBook(id) {
      try {
        const response = await axios.get(`${API_URL}/books/${id}`);
        return response.data;
      } catch (error) {
        console.error(`Error fetching book with id ${id}:`, error);
        throw error;
      }
    },
    async createBook(bookData) {
      try {
        const response = await axios.post(`${API_URL}/books`, bookData);
        // Update the local books array
        this.books.push(response.data);
        return response.data;
      } catch (error) {
        console.error('Error creating book:', error);
        throw error;
      }
    },
    async updateBook(id, bookData) {
      try {
        const response = await axios.put(`${API_URL}/books/${id}`, bookData);
        // Update the book in the local array
        const index = this.books.findIndex(book => book.id === id);
        if (index !== -1) {
          this.books[index] = response.data;
        }
        return response.data;
      } catch (error) {
        console.error(`Error updating book with id ${id}:`, error);
        throw error;
      }
    },
    async deleteBook(id) {
      try {
        await axios.delete(`${API_URL}/books/${id}`);
        // Remove the book from the local array
        this.books = this.books.filter(book => book.id !== id);
        return true;
      } catch (error) {
        console.error(`Error deleting book with id ${id}:`, error);
        throw error;
      }
    },
    async searchBooks(query) {
      this.loading = true;
      try {
        const response = await axios.get(`${API_URL}/books/search/${query}`);
        this.books = response.data;
        this.error = null;
        return response.data;
      } catch (error) {
        this.error = 'Failed to search books';
        console.error('Error searching books:', error);
        throw error;
      } finally {
        this.loading = false;
      }
    }
  }
});

// Categories Store
export const useCategoriesStore = defineStore('categories', {
  state: () => ({
    categories: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchCategories() {
      this.loading = true;
      try {
        const response = await axios.get(`${API_URL}/categories`);
        this.categories = response.data;
        this.error = null;
      } catch (error) {
        this.error = 'Failed to fetch categories';
        console.error('Error fetching categories:', error);
      } finally {
        this.loading = false;
      }
    },
    async getCategory(id) {
      try {
        const response = await axios.get(`${API_URL}/categories/${id}`);
        return response.data;
      } catch (error) {
        console.error(`Error fetching category with id ${id}:`, error);
        throw error;
      }
    },
    async createCategory(categoryData) {
      try {
        const response = await axios.post(`${API_URL}/categories`, categoryData);
        this.categories.push(response.data);
        return response.data;
      } catch (error) {
        console.error('Error creating category:', error);
        throw error;
      }
    },
    async updateCategory(id, categoryData) {
      try {
        const response = await axios.put(`${API_URL}/categories/${id}`, categoryData);
        const index = this.categories.findIndex(category => category.id === id);
        if (index !== -1) {
          this.categories[index] = response.data;
        }
        return response.data;
      } catch (error) {
        console.error(`Error updating category with id ${id}:`, error);
        throw error;
      }
    },
    async deleteCategory(id) {
      try {
        await axios.delete(`${API_URL}/categories/${id}`);
        this.categories = this.categories.filter(category => category.id !== id);
        return true;
      } catch (error) {
        console.error(`Error deleting category with id ${id}:`, error);
        throw error;
      }
    }
  }
});

// Members Store
export const useMembersStore = defineStore('members', {
  state: () => ({
    members: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchMembers() {
      this.loading = true;
      try {
        const response = await axios.get(`${API_URL}/members`);
        this.members = response.data;
        this.error = null;
      } catch (error) {
        this.error = 'Failed to fetch members';
        console.error('Error fetching members:', error);
      } finally {
        this.loading = false;
      }
    },
    async getMember(id) {
      try {
        const response = await axios.get(`${API_URL}/members/${id}`);
        return response.data;
      } catch (error) {
        console.error(`Error fetching member with id ${id}:`, error);
        throw error;
      }
    },
    async getMemberBorrowings(id) {
      try {
        const response = await axios.get(`${API_URL}/members/${id}/borrowings`);
        return response.data;
      } catch (error) {
        console.error(`Error fetching borrowings for member with id ${id}:`, error);
        throw error;
      }
    },
    async createMember(memberData) {
      try {
        const response = await axios.post(`${API_URL}/members`, memberData);
        this.members.push(response.data);
        return response.data;
      } catch (error) {
        console.error('Error creating member:', error);
        throw error;
      }
    },
    async updateMember(id, memberData) {
      try {
        const response = await axios.put(`${API_URL}/members/${id}`, memberData);
        const index = this.members.findIndex(member => member.id === id);
        if (index !== -1) {
          this.members[index] = response.data;
        }
        return response.data;
      } catch (error) {
        console.error(`Error updating member with id ${id}:`, error);
        throw error;
      }
    },
    async deleteMember(id) {
      try {
        await axios.delete(`${API_URL}/members/${id}`);
        this.members = this.members.filter(member => member.id !== id);
        return true;
      } catch (error) {
        console.error(`Error deleting member with id ${id}:`, error);
        throw error;
      }
    }
  }
});

// Borrowings Store
export const useBorrowingsStore = defineStore('borrowings', {
  state: () => ({
    borrowings: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchBorrowings() {
      this.loading = true;
      try {
        const response = await axios.get(`${API_URL}/borrowings`);
        this.borrowings = response.data;
        this.error = null;
      } catch (error) {
        this.error = 'Failed to fetch borrowings';
        console.error('Error fetching borrowings:', error);
      } finally {
        this.loading = false;
      }
    },
    async getBorrowingsByStatus(status) {
      this.loading = true;
      try {
        const response = await axios.get(`${API_URL}/borrowings/status/${status}`);
        this.borrowings = response.data;
        this.error = null;
        return response.data;
      } catch (error) {
        this.error = `Failed to fetch ${status} borrowings`;
        console.error(`Error fetching ${status} borrowings:`, error);
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async getBorrowing(id) {
      try {
        const response = await axios.get(`${API_URL}/borrowings/${id}`);
        return response.data;
      } catch (error) {
        console.error(`Error fetching borrowing with id ${id}:`, error);
        throw error;
      }
    },
    async createBorrowing(borrowingData) {
      try {
        const response = await axios.post(`${API_URL}/borrowings`, borrowingData);
        this.borrowings.unshift(response.data);
        return response.data;
      } catch (error) {
        console.error('Error creating borrowing:', error);
        throw error;
      }
    },
    async returnBook(id, returnData) {
      try {
        const response = await axios.patch(`${API_URL}/borrowings/${id}/return`, returnData);
        // Update the borrowing in the local array
        const index = this.borrowings.findIndex(borrowing => borrowing.id === id);
        if (index !== -1) {
          this.borrowings[index] = response.data;
        }
        return response.data;
      } catch (error) {
        console.error(`Error returning book for borrowing with id ${id}:`, error);
        throw error;
      }
    },
    async extendDueDate(id, dueDateData) {
      try {
        const response = await axios.patch(`${API_URL}/borrowings/${id}/extend`, dueDateData);
        // Update the borrowing in the local array
        const index = this.borrowings.findIndex(borrowing => borrowing.id === id);
        if (index !== -1) {
          this.borrowings[index] = response.data;
        }
        return response.data;
      } catch (error) {
        console.error(`Error extending due date for borrowing with id ${id}:`, error);
        throw error;
      }
    },
    async checkOverdueBooks() {
      try {
        const response = await axios.post(`${API_URL}/borrowings/check-overdue`);
        // Refresh the borrowings list after checking for overdue books
        await this.fetchBorrowings();
        return response.data;
      } catch (error) {
        console.error('Error checking for overdue books:', error);
        throw error;
      }
    }
  }
});