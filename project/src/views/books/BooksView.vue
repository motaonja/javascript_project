<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import BaseTable from '../../components/ui/BaseTable.vue'
import BookService from '../../services/BookService'
import type { Book, SearchParams } from '../../types'

const router = useRouter()
const books = ref<Book[]>([])
const loading = ref(true)
const searchQuery = ref('')
const searchParams = ref<SearchParams>({
  page: 1,
  limit: 10,
  sortBy: 'title',
  sortOrder: 'asc'
})

// Table headers
const headers = ['Title', 'Author', 'Genre', 'Published', 'Status']

// Fetch books
const fetchBooks = async () => {
  try {
    loading.value = true
    books.value = await BookService.getAll(searchParams.value)
  } catch (error) {
    console.error('Error fetching books:', error)
  } finally {
    loading.value = false
  }
}

// Handle search
const handleSearch = async () => {
  if (searchQuery.value.trim()) {
    try {
      loading.value = true
      books.value = await BookService.search(searchQuery.value)
    } catch (error) {
      console.error('Error searching books:', error)
    } finally {
      loading.value = false
    }
  } else {
    fetchBooks()
  }
}

// Navigate to book details
const viewBook = (id: string) => {
  router.push({ name: 'book-details', params: { id } })
}

// Navigate to edit book
const editBook = (id: string) => {
  router.push({ name: 'edit-book', params: { id } })
}

// Delete book
const deleteBook = async (id: string) => {
  if (confirm('Are you sure you want to delete this book?')) {
    try {
      await BookService.delete(id)
      books.value = books.value.filter(book => book.id !== id)
    } catch (error) {
      console.error('Error deleting book:', error)
    }
  }
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

onMounted(() => {
  fetchBooks()
})
</script>

<template>
  <div>
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Books</h1>
      
      <div class="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3">
        <div class="relative">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search books..."
            class="form-input w-full sm:w-64"
            @keyup.enter="handleSearch"
          />
          <button
            @click="handleSearch"
            class="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <svg class="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
        
        <router-link to="/books/add" class="btn-primary flex items-center justify-center">
          <svg class="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add Book
        </router-link>
      </div>
    </div>
    
    <BaseCard>
      <BaseTable :headers="headers" :loading="loading">
        <tr v-for="book in books" :key="book.id" class="hover:bg-gray-50 cursor-pointer" @click="viewBook(book.id)">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center">
              <div class="h-10 w-8 bg-gray-200 flex-shrink-0 mr-3 rounded"></div>
              <div>
                <div class="text-sm font-medium text-gray-900">{{ book.title }}</div>
                <div class="text-sm text-gray-500">ISBN: {{ book.isbn }}</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ book.author }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ book.genre }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ book.publishedYear }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span
              class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
              :class="book.availableQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
            >
              {{ book.availableQuantity > 0 ? 'Available' : 'Unavailable' }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
            <div class="flex items-center justify-end space-x-2">
              <button @click.stop="editBook(book.id)" class="text-primary-600 hover:text-primary-900">
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button @click.stop="deleteBook(book.id)" class="text-red-600 hover:text-red-900">
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </td>
        </tr>
      </BaseTable>
    </BaseCard>
  </div>
</template>