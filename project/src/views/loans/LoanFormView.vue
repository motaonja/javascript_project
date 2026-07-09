<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import LoanService from '../../services/LoanService'
import BookService from '../../services/BookService'
import UserService from '../../services/UserService'
import type { Loan, Book, User } from '../../types'

const router = useRouter()
const route = useRoute()
const isEditMode = computed(() => route.name === 'edit-loan')
const loanId = computed(() => route.params.id as string)

// Loan form data
const loan = ref<Partial<Loan>>({
  userId: '',
  bookId: '',
  loanDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 14 days from now
  status: 'active'
})

// Book and user lists
const books = ref<Book[]>([])
const users = ref<User[]>([])
const selectedBook = ref<Book | null>(null)
const selectedUser = ref<User | null>(null)

// Form state
const loading = ref(false)
const errors = ref<Record<string, string>>({})

// Check if we have query params for bookId or userId
const bookIdParam = route.query.bookId as string | undefined
const userIdParam = route.query.userId as string | undefined

// Fetch loan data for edit mode
const fetchLoan = async () => {
  if (isEditMode.value) {
    try {
      loading.value = true
      const fetchedLoan = await LoanService.getById(loanId.value)
      loan.value = { ...fetchedLoan }
      
      // Format dates for input
      if (loan.value.loanDate) {
        loan.value.loanDate = new Date(loan.value.loanDate).toISOString().split('T')[0]
      }
      if (loan.value.dueDate) {
        loan.value.dueDate = new Date(loan.value.dueDate).toISOString().split('T')[0]
      }
      if (loan.value.returnDate) {
        loan.value.returnDate = new Date(loan.value.returnDate).toISOString().split('T')[0]
      }
    } catch (error) {
      console.error('Error fetching loan:', error)
    } finally {
      loading.value = false
    }
  } else if (bookIdParam) {
    loan.value.bookId = bookIdParam
  } else if (userIdParam) {
    loan.value.userId = userIdParam
  }
}

// Fetch books and users
const fetchBooksAndUsers = async () => {
  try {
    loading.value = true
    
    // Get available books
    const fetchedBooks = await BookService.getAll()
    books.value = fetchedBooks.filter(book => book.availableQuantity > 0 || (isEditMode.value && book.id === loan.value.bookId))
    
    // Get active users
    const fetchedUsers = await UserService.getAll()
    users.value = fetchedUsers.filter(user => user.membershipStatus === 'active' || (isEditMode.value && user.id === loan.value.userId))
    
    // Set selected book and user if we have IDs
    if (loan.value.bookId) {
      selectedBook.value = books.value.find(book => book.id === loan.value.bookId) || null
    }
    
    if (loan.value.userId) {
      selectedUser.value = users.value.find(user => user.id === loan.value.userId) || null
    }
  } catch (error) {
    console.error('Error fetching books and users:', error)
  } finally {
    loading.value = false
  }
}

// Watch for changes in book and user selection
watch(() => loan.value.bookId, (newBookId) => {
  if (newBookId) {
    selectedBook.value = books.value.find(book => book.id === newBookId) || null
  }
})

watch(() => loan.value.userId, (newUserId) => {
  if (newUserId) {
    selectedUser.value = users.value.find(user => user.id === newUserId) || null
  }
})

// Validate form
const validateForm = () => {
  const newErrors: Record<string, string> = {}
  
  if (!loan.value.userId) {
    newErrors.userId = 'User is required'
  }
  
  if (!loan.value.bookId) {
    newErrors.bookId = 'Book is required'
  }
  
  if (!loan.value.loanDate) {
    newErrors.loanDate = 'Loan date is required'
  }
  
  if (!loan.value.dueDate) {
    newErrors.dueDate = 'Due date is required'
  } else {
    const loanDate = new Date(loan.value.loanDate || '')
    const dueDate = new Date(loan.value.dueDate)
    
    if (dueDate <= loanDate) {
      newErrors.dueDate = 'Due date must be after loan date'
    }
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

// Submit form
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }
  
  try {
    loading.value = true
    
    if (isEditMode.value) {
      await LoanService.update(loanId.value, loan.value)
    } else {
      await LoanService.create(loan.value)
    }
    
    router.push({ name: 'loans' })
  } catch (error) {
    console.error('Error saving loan:', error)
  } finally {
    loading.value = false
  }
}

// Cancel form
const handleCancel = () => {
  router.push({ name: 'loans' })
}

onMounted(() => {
  fetchLoan()
  fetchBooksAndUsers()
})
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-900">{{ isEditMode ? 'Edit Loan' : 'Create New Loan' }}</h1>
    </div>
    
    <BaseCard>
      <div v-if="loading" class="flex justify-center py-6">
        <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
      
      <form v-else @submit.prevent="handleSubmit" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- User Selection -->
          <div>
            <label for="userId" class="form-label">User <span class="text-red-500">*</span></label>
            <select
              id="userId"
              v-model="loan.userId"
              class="form-input"
              :class="{ 'border-red-500': errors.userId }"
            >
              <option value="">Select a user</option>
              <option v-for="user in users" :key="user.id" :value="user.id">
                {{ user.name }} ({{ user.email }})
              </option>
            </select>
            <p v-if="errors.userId" class="form-error">{{ errors.userId }}</p>
          </div>
          
          <!-- Book Selection -->
          <div>
            <label for="bookId" class="form-label">Book <span class="text-red-500">*</span></label>
            <select
              id="bookId"
              v-model="loan.bookId"
              class="form-input"
              :class="{ 'border-red-500': errors.bookId }"
            >
              <option value="">Select a book</option>
              <option v-for="book in books" :key="book.id" :value="book.id" :disabled="book.availableQuantity <= 0 && book.id !== loan.bookId">
                {{ book.title }} ({{ book.availableQuantity > 0 ? `${book.availableQuantity} available` : 'Unavailable' }})
              </option>
            </select>
            <p v-if="errors.bookId" class="form-error">{{ errors.bookId }}</p>
          </div>
          
          <!-- Loan Date -->
          <div>
            <label for="loanDate" class="form-label">Loan Date <span class="text-red-500">*</span></label>
            <input
              id="loanDate"
              v-model="loan.loanDate"
              type="date"
              class="form-input"
              :class="{ 'border-red-500': errors.loanDate }"
            />
            <p v-if="errors.loanDate" class="form-error">{{ errors.loanDate }}</p>
          </div>
          
          <!-- Due Date -->
          <div>
            <label for="dueDate" class="form-label">Due Date <span class="text-red-500">*</span></label>
            <input
              id="dueDate"
              v-model="loan.dueDate"
              type="date"
              class="form-input"
              :class="{ 'border-red-500': errors.dueDate }"
            />
            <p v-if="errors.dueDate" class="form-error">{{ errors.dueDate }}</p>
          </div>
          
          <!-- Return Date (only for edit mode) -->
          <div v-if="isEditMode">
            <label for="returnDate" class="form-label">Return Date</label>
            <input
              id="returnDate"
              v-model="loan.returnDate"
              type="date"
              class="form-input"
            />
          </div>
          
          <!-- Status (only for edit mode) -->
          <div v-if="isEditMode">
            <label for="status" class="form-label">Status</label>
            <select
              id="status"
              v-model="loan.status"
              class="form-input"
            >
              <option value="active">Active</option>
              <option value="overdue">Overdue</option>
              <option value="returned">Returned</option>
            </select>
          </div>
        </div>
        
        <!-- Information Cards -->
        <div v-if="selectedUser || selectedBook" class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <!-- Selected User Info -->
          <div v-if="selectedUser" class="border rounded-lg p-4 bg-gray-50">
            <h3 class="text-sm font-medium text-gray-500">Selected User</h3>
            <p class="mt-1 text-sm font-medium">{{ selectedUser.name }}</p>
            <p class="text-xs text-gray-500">{{ selectedUser.email }}</p>
            <div class="mt-2 flex items-center">
              <span
                class="px-2 py-1 text-xs leading-tight font-semibold rounded-full"
                :class="{
                  'bg-green-100 text-green-800': selectedUser.membershipStatus === 'active',
                  'bg-red-100 text-red-800': selectedUser.membershipStatus === 'expired',
                  'bg-yellow-100 text-yellow-800': selectedUser.membershipStatus === 'suspended',
                }"
              >
                {{ selectedUser.membershipStatus }}
              </span>
            </div>
          </div>
          
          <!-- Selected Book Info -->
          <div v-if="selectedBook" class="border rounded-lg p-4 bg-gray-50">
            <h3 class="text-sm font-medium text-gray-500">Selected Book</h3>
            <p class="mt-1 text-sm font-medium">{{ selectedBook.title }}</p>
            <p class="text-xs text-gray-500">by {{ selectedBook.author }}</p>
            <div class="mt-2 flex items-center">
              <span
                class="px-2 py-1 text-xs leading-tight font-semibold rounded-full"
                :class="selectedBook.availableQuantity > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
              >
                {{ selectedBook.availableQuantity > 0 ? `${selectedBook.availableQuantity} available` : 'Unavailable' }}
              </span>
            </div>
          </div>
        </div>
        
        <!-- Form Actions -->
        <div class="flex items-center justify-end space-x-3">
          <button
            type="button"
            @click="handleCancel"
            class="btn-outline"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="btn-primary"
            :disabled="loading"
          >
            {{ isEditMode ? 'Update Loan' : 'Create Loan' }}
          </button>
        </div>
      </form>
    </BaseCard>
  </div>
</template>