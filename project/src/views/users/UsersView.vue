<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import BaseTable from '../../components/ui/BaseTable.vue'
import UserService from '../../services/UserService'
import type { User, SearchParams } from '../../types'

const router = useRouter()
const users = ref<User[]>([])
const loading = ref(true)
const searchQuery = ref('')
const searchParams = ref<SearchParams>({
  page: 1,
  limit: 10,
  sortBy: 'name',
  sortOrder: 'asc'
})

// Table headers
const headers = ['User', 'Email', 'Role', 'Status', 'Joined']

// Fetch users
const fetchUsers = async () => {
  try {
    loading.value = true
    users.value = await UserService.getAll(searchParams.value)
  } catch (error) {
    console.error('Error fetching users:', error)
  } finally {
    loading.value = false
  }
}

// Handle search
const handleSearch = async () => {
  if (searchQuery.value.trim()) {
    try {
      loading.value = true
      users.value = await UserService.search(searchQuery.value)
    } catch (error) {
      console.error('Error searching users:', error)
    } finally {
      loading.value = false
    }
  } else {
    fetchUsers()
  }
}

// Navigate to user details
const viewUser = (id: string) => {
  router.push({ name: 'user-details', params: { id } })
}

// Navigate to edit user
const editUser = (id: string) => {
  router.push({ name: 'edit-user', params: { id } })
}

// Delete user
const deleteUser = async (id: string) => {
  if (confirm('Are you sure you want to delete this user?')) {
    try {
      await UserService.delete(id)
      users.value = users.value.filter(user => user.id !== id)
    } catch (error) {
      console.error('Error deleting user:', error)
    }
  }
}

// Format date
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString()
}

onMounted(() => {
  fetchUsers()
})
</script>

<template>
  <div>
    <div class="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Users</h1>
      
      <div class="mt-4 md:mt-0 flex flex-col sm:flex-row gap-3">
        <div class="relative">
          <input
            type="text"
            v-model="searchQuery"
            placeholder="Search users..."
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
        
        <router-link to="/users/add" class="btn-primary flex items-center justify-center">
          <svg class="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add User
        </router-link>
      </div>
    </div>
    
    <BaseCard>
      <BaseTable :headers="headers" :loading="loading">
        <tr v-for="user in users" :key="user.id" class="hover:bg-gray-50 cursor-pointer" @click="viewUser(user.id)">
          <td class="px-6 py-4 whitespace-nowrap">
            <div class="flex items-center">
              <div class="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-800 font-medium text-sm">
                {{ user.name.substring(0, 2).toUpperCase() }}
              </div>
              <div class="ml-4">
                <div class="text-sm font-medium text-gray-900">{{ user.name }}</div>
                <div v-if="user.phone" class="text-sm text-gray-500">{{ user.phone }}</div>
              </div>
            </div>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ user.email }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
              {{ user.role }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap">
            <span
              class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
              :class="{
                'bg-green-100 text-green-800': user.membershipStatus === 'active',
                'bg-red-100 text-red-800': user.membershipStatus === 'expired',
                'bg-yellow-100 text-yellow-800': user.membershipStatus === 'suspended',
              }"
            >
              {{ user.membershipStatus }}
            </span>
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
            {{ formatDate(user.membershipDate) }}
          </td>
          <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
            <div class="flex items-center justify-end space-x-2">
              <button @click.stop="editUser(user.id)" class="text-primary-600 hover:text-primary-900">
                <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button @click.stop="deleteUser(user.id)" class="text-red-600 hover:text-red-900">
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