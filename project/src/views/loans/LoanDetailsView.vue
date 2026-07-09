<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import LoanService from '../../services/LoanService'
import type { Loan } from '../../types'

const router = useRouter()
const route = useRoute()
const loanId = route.params.id as string

const loan = ref<Loan | null>(null)
const loading = ref(true)

// Fetch loan data
const fetchLoan = async () => {
  try {
    loading.value = true
    loan.value = await LoanService.getById(loanId)
  } catch (error) {
    console.error('Error fetching loan:', error)
  } finally {
    loading.value = false
  }
}

// Return a book
const returnBook = async () => {
  try {
    loading.value = true
    loan.value = await LoanService.returnBook(loanId)
  } catch (error) {
    console.error('Error returning book:', error)
  } finally {
    loading.value = false
  }
}

// Navigate to edit loan
const editLoan = () => {
  router.push({ name: 'edit-loan', params: { id: loanId } })
}

// Delete loan
const deleteLoan = async () => {
  if (confirm('Are you sure you want to delete this loan record?')) {
    try {
      await LoanService.delete(loanId)
      router.push({ name: 'loans' })
    } catch (error) {
      console.error('Error deleting loan:', error)
    }
  }
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Check if loan is overdue
const isOverdue = computed(() => {
  if (!loan.value) return false
  
  const dueDate = new Date(loan.value.dueDate)
  const today = new Date()
  
  return dueDate < today && loan.value.status !== 'returned'
})

// Calculate days overdue
const daysOverdue = computed(() => {
  if (!loan.value || !isOverdue.value) return 0
  
  const dueDate = new Date(loan.value.dueDate)
  const today = new Date()
  const diffTime = Math.abs(today.getTime() - dueDate.getTime())
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
})

onMounted(() => {
  fetchLoan()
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
      <h1 class="text-2xl font-bold text-gray-900">Loan Details</h1>
    </div>
    
    <div v-if="loading" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
    </div>
    
    <div v-else-if="loan" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Loan Summary -->
      <div class="lg:col-span-2">
        <BaseCard>
          <div class="mb-6 flex justify-between items-center">
            <div>
              <h2 class="text-xl font-bold text-gray-900">Loan Information</h2>
              <p class="text-gray-500">Loan ID: {{ loan.id }}</p>
            </div>
            <span
              class="px-3 py-1 text-sm font-medium rounded-full"
              :class="{
                'bg-blue-100 text-blue-800': loan.status === 'active',
                'bg-red-100 text-red-800': loan.status === 'overdue',
                'bg-green-100 text-green-800': loan.status === 'returned'
              }"
            >
              {{ loan.status }}
            </span>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- User Info -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="text-lg font-medium text-gray-900 mb-2">Borrower</h3>
              
              <div class="flex items-center">
                <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-800 font-medium text-sm">
                  {{ loan.user?.name?.substring(0, 2).toUpperCase() || 'U' }}
                </div>
                <div class="ml-3">
                  <p class="font-medium">{{ loan.user?.name || 'User #' + loan.userId }}</p>
                  <p class="text-sm text-gray-500">{{ loan.user?.email || '' }}</p>
                </div>
              </div>
            </div>
            
            <!-- Book Info -->
            <div class="bg-gray-50 p-4 rounded-lg">
              <h3 class="text-lg font-medium text-gray-900 mb-2">Book</h3>
              
              <div class="flex items-center">
                <div class="h-12 w-10 bg-gray-200 flex-shrink-0 mr-3 rounded"></div>
                <div>
                  <p class="font-medium">{{ loan.book?.title || 'Book #' + loan.bookId }}</p>
                  <p class="text-sm text-gray-500">{{ loan.book?.author || '' }}</p>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Dates -->
          <div class="mt-6 p-4 border rounded-lg">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p class="text-sm text-gray-500">Loan Date</p>
                <p class="font-medium">{{ formatDate(loan.loanDate) }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Due Date</p>
                <p class="font-medium" :class="{ 'text-red-600': isOverdue }">
                  {{ formatDate(loan.dueDate) }}
                  <span v-if="isOverdue" class="text-xs text-red-600 font-normal ml-1">
                    ({{ daysOverdue }} days overdue)
                  </span>
                </p>
              </div>
              <div>
                <p class="text-sm text-gray-500">Return Date</p>
                <p class="font-medium">
                  {{ loan.returnDate ? formatDate(loan.returnDate) : 'Not returned yet' }}
                </p>
              </div>
            </div>
          </div>
          
          <!-- Fine Information (if overdue) -->
          <div v-if="isOverdue || loan.fineAmount" class="mt-6 p-4 border border-red-200 bg-red-50 rounded-lg">
            <h3 class="text-lg font-medium text-red-700 mb-2">Fine Information</h3>
            <p class="text-red-600">
              {{ loan.fineAmount ? `Fine amount: $${loan.fineAmount.toFixed(2)}` : `This loan is overdue by ${daysOverdue} days.` }}
            </p>
          </div>
        </BaseCard>
      </div>
      
      <!-- Actions -->
      <div>
        <BaseCard>
          <h3 class="text-lg font-medium text-gray-900 mb-4">Actions</h3>
          
          <div class="space-y-3">
            <button
              v-if="loan.status !== 'returned'"
              @click="returnBook"
              class="w-full btn-primary flex items-center justify-center"
            >
              <svg class="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Return Book
            </button>
            
            <button
              @click="editLoan"
              class="w-full btn-outline flex items-center justify-center"
            >
              <svg class="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit Loan
            </button>
            
            <button
              @click="deleteLoan"
              class="w-full btn-danger flex items-center justify-center"
            >
              <svg class="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete Loan
            </button>
          </div>
          
          <div class="mt-6 pt-6 border-t border-gray-200">
            <router-link
              :to="{ name: 'loans' }"
              class="text-primary-600 hover:text-primary-800 font-medium"
            >
              &larr; Back to all loans
            </router-link>
          </div>
        </BaseCard>
      </div>
    </div>
    
    <div v-else class="text-center py-12">
      <p class="text-gray-500">Loan not found</p>
      <button @click="router.push({ name: 'loans' })" class="mt-4 btn-primary">
        Back to Loans
      </button>
    </div>
  </div>
</template>