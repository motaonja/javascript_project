<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import BaseCard from '../components/ui/BaseCard.vue'
import BookService from '../services/BookService'
import UserService from '../services/UserService'
import LoanService from '../services/LoanService'
import type { Book, User, Loan } from '../types'
import { Chart, registerables } from 'chart.js'
import { Pie, Bar } from 'vue-chartjs'

Chart.register(...registerables)

// Dashboard stats
const stats = ref({
  totalBooks: 0,
  availableBooks: 0,
  totalUsers: 0,
  activeLoans: 0,
  overdueLoans: 0
})

// Recent data
const recentBooks = ref<Book[]>([])
const recentLoans = ref<Loan[]>([])

// Loading states
const loading = ref(true)

// Fetch dashboard data
const fetchDashboardData = async () => {
  try {
    loading.value = true
    
    // Get books
    const books = await BookService.getAll()
    recentBooks.value = books.slice(0, 5)
    stats.value.totalBooks = books.length
    stats.value.availableBooks = books.reduce((acc, book) => acc + book.availableQuantity, 0)
    
    // Get users
    const users = await UserService.getAll()
    stats.value.totalUsers = users.length
    
    // Get loans
    const loans = await LoanService.getAll()
    recentLoans.value = loans.slice(0, 5)
    stats.value.activeLoans = loans.filter(loan => loan.status === 'active').length
    stats.value.overdueLoans = loans.filter(loan => loan.status === 'overdue').length
    
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
  } finally {
    loading.value = false
  }
}

// Chart data
const loanStatusData = computed(() => ({
  labels: ['Active', 'Overdue', 'Returned'],
  datasets: [
    {
      backgroundColor: ['#4338ca', '#ef4444', '#10b981'],
      data: [stats.value.activeLoans, stats.value.overdueLoans, 10] // Assuming 10 returned loans for demo
    }
  ]
}))

const bookStatusData = computed(() => ({
  labels: ['Available', 'Checked Out'],
  datasets: [
    {
      backgroundColor: ['#10b981', '#f59e0b'],
      data: [stats.value.availableBooks, stats.value.totalBooks - stats.value.availableBooks]
    }
  ]
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false
}

onMounted(() => {
  fetchDashboardData()
})
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
    
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
    </div>
    
    <div v-else>
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <BaseCard>
          <div class="flex items-center">
            <div class="flex-shrink-0 h-10 w-10 rounded-md bg-primary-600 flex items-center justify-center">
              <svg class="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">Total Books</h3>
              <p class="text-2xl font-semibold text-gray-700">{{ stats.totalBooks }}</p>
            </div>
          </div>
        </BaseCard>
        
        <BaseCard>
          <div class="flex items-center">
            <div class="flex-shrink-0 h-10 w-10 rounded-md bg-secondary-600 flex items-center justify-center">
              <svg class="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">Total Users</h3>
              <p class="text-2xl font-semibold text-gray-700">{{ stats.totalUsers }}</p>
            </div>
          </div>
        </BaseCard>
        
        <BaseCard>
          <div class="flex items-center">
            <div class="flex-shrink-0 h-10 w-10 rounded-md bg-accent-500 flex items-center justify-center">
              <svg class="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">Active Loans</h3>
              <p class="text-2xl font-semibold text-gray-700">{{ stats.activeLoans }}</p>
            </div>
          </div>
        </BaseCard>
        
        <BaseCard>
          <div class="flex items-center">
            <div class="flex-shrink-0 h-10 w-10 rounded-md bg-red-600 flex items-center justify-center">
              <svg class="h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="ml-4">
              <h3 class="text-lg font-medium text-gray-900">Overdue Loans</h3>
              <p class="text-2xl font-semibold text-gray-700">{{ stats.overdueLoans }}</p>
            </div>
          </div>
        </BaseCard>
      </div>
      
      <!-- Charts -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <BaseCard title="Loan Status">
          <div class="h-64">
            <Pie :data="loanStatusData" :options="chartOptions" />
          </div>
        </BaseCard>
        
        <BaseCard title="Book Availability">
          <div class="h-64">
            <Pie :data="bookStatusData" :options="chartOptions" />
          </div>
        </BaseCard>
      </div>
      
      <!-- Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BaseCard title="Recent Books">
          <div class="space-y-3">
            <div v-for="book in recentBooks" :key="book.id" class="flex items-center p-3 border-b border-gray-100 last:border-0">
              <div class="w-10 h-14 bg-gray-200 rounded flex items-center justify-center mr-3">
                <svg class="h-6 w-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="text-sm font-medium text-gray-900 truncate">{{ book.title }}</h4>
                <p class="text-xs text-gray-500">{{ book.author }}</p>
              </div>
              <div class="ml-2">
                <span class="badge" :class="book.availableQuantity > 0 ? 'badge-success' : 'badge-danger'">
                  {{ book.availableQuantity > 0 ? 'Available' : 'Out of stock' }}
                </span>
              </div>
            </div>
            
            <div v-if="recentBooks.length === 0" class="py-4 text-center text-gray-500">
              No books found
            </div>
            
            <div class="pt-3">
              <router-link to="/books" class="text-sm font-medium text-primary-600 hover:text-primary-700">
                View all books →
              </router-link>
            </div>
          </div>
        </BaseCard>
        
        <BaseCard title="Recent Loans">
          <div class="space-y-3">
            <div v-for="loan in recentLoans" :key="loan.id" class="flex items-center p-3 border-b border-gray-100 last:border-0">
              <div class="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                <svg class="h-6 w-6 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="text-sm font-medium text-gray-900 truncate">
                  {{ loan.user?.name || 'User #' + loan.userId }}
                </h4>
                <p class="text-xs text-gray-500 truncate">
                  {{ loan.book?.title || 'Book #' + loan.bookId }}
                </p>
              </div>
              <div class="ml-2">
                <span class="badge" 
                  :class="{
                    'badge-success': loan.status === 'returned',
                    'badge-info': loan.status === 'active',
                    'badge-danger': loan.status === 'overdue'
                  }">
                  {{ loan.status }}
                </span>
              </div>
            </div>
            
            <div v-if="recentLoans.length === 0" class="py-4 text-center text-gray-500">
              No loans found
            </div>
            
            <div class="pt-3">
              <router-link to="/loans" class="text-sm font-medium text-primary-600 hover:text-primary-700">
                View all loans →
              </router-link>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>