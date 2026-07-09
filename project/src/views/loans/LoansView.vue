<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import BaseTable from '../../components/ui/BaseTable.vue'
import LoanService from '../../services/LoanService'
import type { Loan, SearchParams } from '../../types'

const router = useRouter()
const loans = ref<Loan[]>([])
const loading = ref(true)
const searchQuery = ref('')
const activeFilter = ref('all') // 'all', 'active', 'overdue', 'returned'
const searchParams = ref<SearchParams>({
  page: 1,
  limit: 10,
  sortBy: 'loanDate',
  sortOrder: 'desc'
})

// Table headers
const headers = ['User', 'Book', 'Loan Date', 'Due Date', 'Status']

// Fetch loans
const fetchLoans = async () => {
  try {
    loading.value = true
    const allLoans = await LoanService.getAll(searchParams.value)
    
    // Apply filter if active
    if (activeFilter.value === 'all') {
      loans.value = allLoans
    } else {
      loans.value = allLoans.filter(loan => loan.status === activeFilter.value)
    }
  } catch (error) {
    console.error('Error fetching loans:', error)
  } finally {
    loading.value = false
  }
}

// Handle search and filter changes
const handleFilterChange = () => {
  fetchLoans()
}

// Return a book
const returnBook = async (id: string) => {
  try {
    await LoanService.returnBook(id)
    // Refresh loans
    fetchLoans()
  } catch (error) {
    console.error('Error returning book:', error)
  }
}

// Navigate to loan details
const viewLoan = (id: string) => {
  router.push({ name: 'loan-details', params: { id } })
}

// Navigate to edit loan
const editLoan = (id: string) => {
  router.push({ name: 'edit-loan', params: { id } })
}

// Delete loan
const deleteLoan = async (id: string) => {
  if (confirm('Are you sure you want to delete this loan record?')) {
    try {
      await LoanService.delete(id)
      loans.value = loans.value.filter(loan => loan.id !== id)
    } catch (error) {
      console.error('Error deleting loan:', error)
    }
  }
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

// Get status badge class
const getStatusBadgeClass = (status: string) => {
  switch (status) {
    case 'active':
      return 'bg-blue-100 text-blue-800'
    case 'overdue':
      return 'bg-red-100 text-red-800'
    case 'returned':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

onMounted(() => {
  fetchLoans()
})
</script>

<template>
  <div>
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Loans</h1>
      
      <div class="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3">
        <select
          v-model="activeFilter"
          @change="handleFilterChange"
          class="form-input w-full sm:w-32"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="overdue">Overdue</option>
          <option value="returned">Returned</option>
        </select>
        
        <router-link to="/loans/add" class="btn-primary flex items-center justify-center">
          <svg class="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Loan
        </router-link>
      </div>
    </div>
    
    <BaseCard>
      <BaseTable :headers="headers" :loading="loading">
        <tr v-for="loan in loans" :key="loan.id" class="hover:bg-gray-50 cursor-pointer" @click="viewLoan(loan.id)">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center">
              <div class="text-sm font-medium text-gray-900">
                {{ loan.user?.name || 'User #' + loan.userId }}
              </div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="text-sm font-medium text-gray-900">
              {{ loan.book?.title || 'Book #' + loan.bookId }}
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ formatDate(loan.loanDate) }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ formatDate(loan.dueDate) }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span
              class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
              :class="getStatusBadgeClass(loan.status)"
            >
              {{ loan.status }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
            <div class="flex items-center justify-end space-x-2">
              <button
                v-if="loan.status !== 'returned'"
                @click.stop="returnBook(loan.id)"
                class="text-green-600 hover:text-green-900"
                title="Return Book"
              >
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
              <button
                @click.stop="editLoan(loan.id)"
                class="text-primary-600 hover:text-primary-900"
                title="Edit Loan"
              >
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                @click.stop="deleteLoan(loan.id)"
                class="text-red-600 hover:text-red-900"
                title="Delete Loan"
              >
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