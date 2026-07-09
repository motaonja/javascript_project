<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import UserService from '../../services/UserService'
import type { User } from '../../types'

const router = useRouter()
const route = useRoute()
const isEditMode = computed(() => route.name === 'edit-user')
const userId = computed(() => route.params.id as string)

// User form data
const user = ref<Partial<User>>({
  name: '',
  email: '',
  password: '',
  role: 'member',
  phone: '',
  address: '',
  membershipStatus: 'active'
})

// For confirming password
const confirmPassword = ref('')

// Form state
const loading = ref(false)
const errors = ref<Record<string, string>>({})

// Fetch user data for edit mode
const fetchUser = async () => {
  if (isEditMode.value) {
    try {
      loading.value = true
      const fetchedUser = await UserService.getById(userId.value)
      // Omit password when editing
      const { password, ...userWithoutPassword } = fetchedUser
      user.value = { ...userWithoutPassword }
    } catch (error) {
      console.error('Error fetching user:', error)
    } finally {
      loading.value = false
    }
  } else {
    // Set default membership date for new users
    user.value.membershipDate = new Date().toISOString().split('T')[0]
  }
}

// Validate form
const validateForm = () => {
  const newErrors: Record<string, string> = {}
  
  if (!user.value.name?.trim()) {
    newErrors.name = 'Name is required'
  }
  
  if (!user.value.email?.trim()) {
    newErrors.email = 'Email is required'
  } else if (!/^\S+@\S+\.\S+$/.test(user.value.email)) {
    newErrors.email = 'Invalid email format'
  }
  
  if (!isEditMode.value) {
    if (!user.value.password?.trim()) {
      newErrors.password = 'Password is required'
    } else if (user.value.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    if (user.value.password !== confirmPassword.value) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
  } else if (user.value.password) {
    if (user.value.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }
    
    if (user.value.password !== confirmPassword.value) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
  }
  
  if (!user.value.role) {
    newErrors.role = 'Role is required'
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
      // If password is empty in edit mode, remove it from the payload
      if (!user.value.password) {
        const { password, ...userWithoutPassword } = user.value
        await UserService.update(userId.value, userWithoutPassword)
      } else {
        await UserService.update(userId.value, user.value)
      }
    } else {
      await UserService.create(user.value)
    }
    
    router.push({ name: 'users' })
  } catch (error) {
    console.error('Error saving user:', error)
  } finally {
    loading.value = false
  }
}

// Cancel form
const handleCancel = () => {
  router.push({ name: 'users' })
}

onMounted(() => {
  fetchUser()
})
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-900">{{ isEditMode ? 'Edit User' : 'Add New User' }}</h1>
    </div>
    
    <BaseCard>
      <div v-if="loading" class="flex justify-center py-6">
        <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
      
      <form v-else @submit.prevent="handleSubmit" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Name -->
          <div>
            <label for="name" class="form-label">Name <span class="text-red-500">*</span></label>
            <input
              id="name"
              v-model="user.name"
              type="text"
              class="form-input"
              :class="{ 'border-red-500': errors.name }"
            />
            <p v-if="errors.name" class="form-error">{{ errors.name }}</p>
          </div>
          
          <!-- Email -->
          <div>
            <label for="email" class="form-label">Email <span class="text-red-500">*</span></label>
            <input
              id="email"
              v-model="user.email"
              type="email"
              class="form-input"
              :class="{ 'border-red-500': errors.email }"
            />
            <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
          </div>
          
          <!-- Password (required for new users, optional for editing) -->
          <div>
            <label for="password" class="form-label">
              Password
              <span v-if="!isEditMode" class="text-red-500">*</span>
              <span v-else class="text-xs text-gray-500">(leave blank to keep current)</span>
            </label>
            <input
              id="password"
              v-model="user.password"
              type="password"
              class="form-input"
              :class="{ 'border-red-500': errors.password }"
            />
            <p v-if="errors.password" class="form-error">{{ errors.password }}</p>
          </div>
          
          <!-- Confirm Password -->
          <div>
            <label for="confirmPassword" class="form-label">
              Confirm Password
              <span v-if="!isEditMode" class="text-red-500">*</span>
            </label>
            <input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              class="form-input"
              :class="{ 'border-red-500': errors.confirmPassword }"
            />
            <p v-if="errors.confirmPassword" class="form-error">{{ errors.confirmPassword }}</p>
          </div>
          
          <!-- Role -->
          <div>
            <label for="role" class="form-label">Role <span class="text-red-500">*</span></label>
            <select
              id="role"
              v-model="user.role"
              class="form-input"
              :class="{ 'border-red-500': errors.role }"
            >
              <option value="admin">Admin</option>
              <option value="librarian">Librarian</option>
              <option value="member">Member</option>
            </select>
            <p v-if="errors.role" class="form-error">{{ errors.role }}</p>
          </div>
          
          <!-- Phone -->
          <div>
            <label for="phone" class="form-label">Phone Number</label>
            <input
              id="phone"
              v-model="user.phone"
              type="text"
              class="form-input"
            />
          </div>
          
          <!-- Membership Status (edit mode only) -->
          <div v-if="isEditMode">
            <label for="membershipStatus" class="form-label">Membership Status</label>
            <select
              id="membershipStatus"
              v-model="user.membershipStatus"
              class="form-input"
            >
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
          
          <!-- Membership Date -->
          <div>
            <label for="membershipDate" class="form-label">Membership Date</label>
            <input
              id="membershipDate"
              v-model="user.membershipDate"
              type="date"
              class="form-input"
            />
          </div>
        </div>
        
        <!-- Address -->
        <div>
          <label for="address" class="form-label">Address</label>
          <textarea
            id="address"
            v-model="user.address"
            rows="3"
            class="form-input"
          ></textarea>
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
            {{ isEditMode ? 'Update User' : 'Add User' }}
          </button>
        </div>
      </form>
    </BaseCard>
  </div>
</template>