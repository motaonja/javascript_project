<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import UserService from '../../services/UserService'
import LoanService from '../../services/LoanService'
import type { User, Loan } from '../../types'

const router = useRouter()
const route = useRoute()
const userId = route.params.id as string

const user = ref<User | null>(null)
const loans = ref<Loan[]>([])
const loading = ref(true)

// Fetch user data
const fetchUserData = async () => {
  try {
    loading.value = true
    
    // Get user details
    user.value = await UserService.getById(userId)
    
    // Get loans for this user
    loans.value = await LoanService.getByUser(userId)
  } catch (error) {
    console.error('Error fetching user data:', error)
  } finally {
    loading.value = false
  }
}

// Navigate to edit user
const editUser = () => {
  router.push({ name: 'edit-user', params: { id: userId } })
}

// Delete user
const deleteUser = async () => {
  if (confirm('Are you sure you want to delete this user?')) {
    try {
      await UserService.delete(userId)
      router.push({ name: 'users' })
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }
}

// Create new loan for this user
const createLoan = () => {
  router.push({ 
    name: 'add-loan',
    query: { userId }
  })
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

onMounted(() => {
  fetchUserData()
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
      <h1 class="text-2xl font-bold text-gray-900">User Details</h1>
    </div>
    
    <div v-if="loading" class="flex justify-center py-12">
      <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
    </div>
    
    <div v-else-if="user" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- User Details -->
      <div>
        <BaseCard>
          <div class="text-center mb-6">
            <div class="mx-auto h-24 w-24 rounded-full bg-primary-100 flex items-center justify-center text-primary-800 text-xl font-medium">
              {{ user.name.substring(0, 2).toUpperCase() }}
            </div>
            <h2 class="mt-4 text-xl font-bold text-gray-900">{{ user.name }}</h2>
            <p class="text-gray-500">{{ user.email }}</p>
          </div>
          
          <div class="border-t border-gray-200 pt-4">
            <dl class="divide-y divide-gray-200">
              <div class="py-3 flex justify-between">
                <dt class="text-sm font-medium text-gray-500">Role</dt>
                <dd class="text-sm font-medium">
                  <span class="px-2 py-1 text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                    {{ user.role }}
                  </span>
                </dd>
              </div>
              <div class="py-3 flex justify-between">
                <dt class="text-sm font-medium text-gray-500">Status</dt>
                <dd class="text-sm font-medium">
                  <span
                    class="px-2 py-1 text-xs leading-5 font-semibold rounded-full"
                    :class="{
                      'bg-green-100 text-green-800': user.membershipStatus === 'active',
                      'bg-red-100 text-red-800': user.membershipStatus === 'expired',
                      'bg-yellow-100 text-yellow-800': user.membershipStatus === 'suspended',
                    }"
                  >
                    {{ user.membershipStatus }}
                  </span>
                </dd>
              </div>
              <div class="py-3 flex justify-between">
                <dt class="text-sm font-medium text-gray-500">Member Since</dt>
                <dd class="text-sm text-gray-900">{{ formatDate(user.membershipDate) }}</dd>
              </div>
              <div class="py-3 flex justify-between">
                <dt class="text-sm font-medium text-gray-500">Phone</dt>
                <dd class="text-sm text-gray-900">{{ user.phone || 'N/A' }}</dd>
              </div>
              <div class="py-3">
                <dt class="text-sm font-medium text-gray-500">Address</dt>
                <dd class="mt-1 text-sm text-gray-900">{{ user.address || 'N/A' }}</dd>
              </div>
            </dl>
          </div>
          
          <div class="mt-6 flex justify-between">
            <button @click="editUser" class="btn-outline">
              <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Edit
            </button>
            <button @click="deleteUser" class="btn-danger">
              <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          </div>
        </BaseCard>
      </div>
      
      <!-- Loan History -->
      <div class="lg:col-span-2">
        <BaseCard>
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-medium text-gray-900">Loan History</h3>
            <button
              @click="createLoan"
              class="btn-primary text-sm py-1"
              :disabled="user.membershipStatus !== 'active'"
            >
              <svg class="h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              New Loan
            </button>
          </div>
          
          <div class="overflow-hidden rounded-lg border border-gray-200">
            <table class="min-w-full divide-y divide-gray-200">
              <thead class="bg-gray-50">
                <tr>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Book</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan Date</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Return Date</th>
                </tr>
              </thead>
              <tbody class="bg-white divide-y divide-gray-200">
                <tr v-for="loan in loans" :key="loan.id" class="hover:bg-gray-50">
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center">
                      <div class="text-sm font-medium text-gray-900">
                        {{ loan.book?.title || 'Book #' + loan.bookId }}
                      </div>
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
                      :class="{
                        'bg-green-100 text-green-800': loan.status === 'returned',
                        'bg-blue-100 text-blue-800': loan.status === 'active',
                        'bg-red-100 text-red-800': loan.status === 'overdue'
                      }"
                    >
                      {{ loan.status }}
                    </span>
                  </td>
                  <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {{ loan.returnDate ? formatDate(loan.returnDate) : 'Not returned' }}
                  </td>
                </tr>
                
                <tr v-if="loans.length === 0">
                  <td colspan="5" class="px-6 py-4 text-center text-sm text-gray-500">
                    No loan history available
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </BaseCard>
      </div>
    </div>
    
    <div v-else class="text-center py-12">
      <p class="text-gray-500">User not found</p>
      <button @click="router.push({ name: 'users' })" class="mt-4 btn-primary">
        Back to Users
      </button>
    </div>
  </div>
</template>