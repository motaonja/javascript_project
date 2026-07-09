<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import BookService from '../../services/BookService'
import LoanService from '../../services/LoanService'
import type { Book, Loan } from '../../types'

const router = useRouter()
const route = useRoute()
const bookId = route.params.id as string

const book = ref<Book | null>(null)
const loans = ref<Loan[]>([])
const loading = ref(true)

// Fetch book data
const fetchBookData = async () => {
  try {
    loading.value = true
    
    // Get book details
    book.value = await BookService.getById(bookId)
    
    // Get loans for this book
    loans.value = await LoanService.getByBook(bookId)
  } catch (error) {
    console.error('Error fetching book data:', error)
  } finally {
    loading.value = false
  }
}

// Navigate to edit book
const editBook = () => {
  router.push({ name: 'edit-book', params: { id: bookId } })
}

// Delete book
const deleteBook = async () => {
  if (confirm('Are you sure you want to delete this book?')) {
    try {
      await BookService.delete(bookId)
      router.push({ name: 'books' })
    } catch (error) {
      console.error('Error deleting book:', error)
    }
  }
}

// Create new loan for this book
const createLoan = () => {
  router.push({ 
    name: 'add-loan',
    query: { bookId }
  })
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

onMounted(() => {
  fetchBookData()
})
</script>

<template>
  <div>
    <div class="flex items-center mb-6">
      <button @click="router.back()" class="mr-3 text-gray-500 hover:text-gray-700">
        <svg class="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
      </button>
      <h1 class="text-2xl font-bold text-gray-900">Book Details</h1>
    </div>
    
    <div v-if="loading" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
    </div>
    
    <div v-else-if="book" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Book Details -->
      <div class="lg:col-span-2">
        <BaseCard>
          <div class="flex flex-col md:flex-row">
            <div class="md:w-1/3 flex justify-center mb-6 md:mb-0">
              <div class="h-56 w-40 bg-gray-200 rounded-lg shadow-md flex items-center justify-center">
                <img
                  v-if="book.coverImage"
                  :src="book.coverImage"
                  :alt="book.title"
                  class="h-full w-full object-cover rounded-lg"
                />
                <svg
                  v-else
                  class="h-12 w-12 text-gray-400"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                  />
                </svg>
              </div>
            </div>
            
            <div class="md:w-2/3 md:pl-6">
              <h2 class="text-2xl font-bold text-gray-900 mb-2">{{ book.title }}</h2>
              <p class="text-lg text-gray-700 mb-4">by {{ book.author }}</p>
              
              <div class="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p class="text-sm text-gray-500">ISBN</p>
                  <p class="font-medium">{{ book.isbn }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Published</p>
                  <p class="font-medium">{{ book.publishedYear }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Genre</p>
                  <p class="font-medium">{{ book.genre }}</p>
                </div>
                <div>
                  <p class="text-sm text-gray-500">Status</p>
                  <p class="font-medium">
                    <span
                      class="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full"
                      :class="book.availableQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
                    >
                      {{ book.availableQuantity > 0 ? 'Available' : 'Unavailable' }}
                    </span>
                  </p>
                </div>
              </div>
              
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm text-gray-500">Availability</p>
                  <p class="font-medium">{{ book.availableQuantity }} / {{ book.quantity }}</p>
                </div>
                
                <div class="flex space-x-2">
                  <button @click="editBook" class="btn-outline">
                    <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  <button @click="deleteBook" class="btn-danger">
                    <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div class="mt-6">
            <h3 class="text-lg font-medium text-gray-900 mb-2">Description</h3>
            <p class="text-gray-700">
              {{ book.description || 'No description available.' }}
            </p>
          </div>
        </BaseCard>
      </div>
      
      <!-- Loan History -->
      <div>
        <BaseCard>
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-medium text-gray-900">Loan History</h3>
            <button
              @click="createLoan"
              class="btn-primary text-sm py-1"
              :disabled="book.availableQuantity <= 0"
            >
              <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              New Loan
            </button>
          </div>
          
          <div class="space-y-3">
            <div
              v-for="loan in loans"
              :key="loan.id"
              class="border border-gray-200 rounded-md p-3 text-sm"
            >
              <div class="flex justify-between">
                <div>
                  <p class="font-medium">{{ loan.user?.name || 'User #' + loan.userId }}</p>
                  <p class="text-gray-500 text-xs">
                    Borrowed: {{ formatDate(loan.loanDate) }}
                  </p>
                </div>
                <span
                  class="badge"
                  :class="{
                    'badge-success': loan.status === 'returned',
                    'badge-info': loan.status === 'active',
                    'badge-danger': loan.status === 'overdue'
                  }"
                >
                  {{ loan.status }}
                </span>
              </div>
              <div class="mt-2 flex justify-between text-xs text-gray-500">
                <p>Due: {{ formatDate(loan.dueDate) }}</p>
                <p v-if="loan.returnDate">Returned: {{ formatDate(loan.returnDate) }}</p>
              </div>
            </div>
            
            <div v-if="loans.length === 0" class="text-center py-4 text-gray-500">
              No loan history available
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
    
    <div v-else class="text-center py-12">
      <p class="text-gray-500">Book not found</p>
      <button @click="router.push({ name: 'books' })" class="mt-4 btn-primary">
        Back to Books
      </button>
    </div>
  </div>
</template>