<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BaseCard from '../../components/ui/BaseCard.vue'
import BookService from '../../services/BookService'
import type { Book } from '../../types'

const router = useRouter()
const route = useRoute()
const isEditMode = computed(() => route.name === 'edit-book')
const bookId = computed(() => route.params.id as string)

// Book form data
const book = ref<Partial<Book>>({
  title: '',
  author: '',
  isbn: '',
  publishedYear: new Date().getFullYear(),
  genre: '',
  description: '',
  coverImage: '',
  quantity: 1,
  availableQuantity: 1
})

// Form state
const loading = ref(false)
const errors = ref<Record<string, string>>({})

// Fetch book data for edit mode
const fetchBook = async () => {
  if (isEditMode.value) {
    try {
      loading.value = true
      const fetchedBook = await BookService.getById(bookId.value)
      book.value = { ...fetchedBook }
    } catch (error) {
      console.error('Error fetching book:', error)
    } finally {
      loading.value = false
    }
  }
}

// Validate form
const validateForm = () => {
  const newErrors: Record<string, string> = {}
  
  if (!book.value.title?.trim()) {
    newErrors.title = 'Title is required'
  }
  
  if (!book.value.author?.trim()) {
    newErrors.author = 'Author is required'
  }
  
  if (!book.value.isbn?.trim()) {
    newErrors.isbn = 'ISBN is required'
  }
  
  if (!book.value.publishedYear) {
    newErrors.publishedYear = 'Published year is required'
  } else if (book.value.publishedYear > new Date().getFullYear()) {
    newErrors.publishedYear = 'Published year cannot be in the future'
  }
  
  if (!book.value.genre?.trim()) {
    newErrors.genre = 'Genre is required'
  }
  
  if (typeof book.value.quantity !== 'number' || book.value.quantity < 1) {
    newErrors.quantity = 'Quantity must be at least 1'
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
      await BookService.update(bookId.value, book.value)
    } else {
      await BookService.create(book.value)
    }
    
    router.push({ name: 'books' })
  } catch (error) {
    console.error('Error saving book:', error)
  } finally {
    loading.value = false
  }
}

// Cancel form
const handleCancel = () => {
  router.push({ name: 'books' })
}

onMounted(() => {
  fetchBook()
})
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="text-2xl font-bold text-gray-900">{{ isEditMode ? 'Edit Book' : 'Add New Book' }}</h1>
    </div>
    
    <BaseCard>
      <div v-if="loading" class="flex justify-center py-6">
        <div class="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
      </div>
      
      <form v-else @submit.prevent="handleSubmit" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Title -->
          <div>
            <label for="title" class="form-label">Title <span class="text-red-500">*</span></label>
            <input
              id="title"
              v-model="book.title"
              type="text"
              class="form-input"
              :class="{ 'border-red-500': errors.title }"
            />
            <p v-if="errors.title" class="form-error">{{ errors.title }}</p>
          </div>
          
          <!-- Author -->
          <div>
            <label for="author" class="form-label">Author <span class="text-red-500">*</span></label>
            <input
              id="author"
              v-model="book.author"
              type="text"
              class="form-input"
              :class="{ 'border-red-500': errors.author }"
            />
            <p v-if="errors.author" class="form-error">{{ errors.author }}</p>
          </div>
          
          <!-- ISBN -->
          <div>
            <label for="isbn" class="form-label">ISBN <span class="text-red-500">*</span></label>
            <input
              id="isbn"
              v-model="book.isbn"
              type="text"
              class="form-input"
              :class="{ 'border-red-500': errors.isbn }"
            />
            <p v-if="errors.isbn" class="form-error">{{ errors.isbn }}</p>
          </div>
          
          <!-- Published Year -->
          <div>
            <label for="publishedYear" class="form-label">Published Year <span class="text-red-500">*</span></label>
            <input
              id="publishedYear"
              v-model.number="book.publishedYear"
              type="number"
              class="form-input"
              :class="{ 'border-red-500': errors.publishedYear }"
            />
            <p v-if="errors.publishedYear" class="form-error">{{ errors.publishedYear }}</p>
          </div>
          
          <!-- Genre -->
          <div>
            <label for="genre" class="form-label">Genre <span class="text-red-500">*</span></label>
            <input
              id="genre"
              v-model="book.genre"
              type="text"
              class="form-input"
              :class="{ 'border-red-500': errors.genre }"
            />
            <p v-if="errors.genre" class="form-error">{{ errors.genre }}</p>
          </div>
          
          <!-- Cover Image URL -->
          <div>
            <label for="coverImage" class="form-label">Cover Image URL</label>
            <input
              id="coverImage"
              v-model="book.coverImage"
              type="text"
              class="form-input"
            />
          </div>
          
          <!-- Quantity -->
          <div>
            <label for="quantity" class="form-label">Quantity <span class="text-red-500">*</span></label>
            <input
              id="quantity"
              v-model.number="book.quantity"
              type="number"
              min="1"
              class="form-input"
              :class="{ 'border-red-500': errors.quantity }"
            />
            <p v-if="errors.quantity" class="form-error">{{ errors.quantity }}</p>
          </div>
          
          <!-- Available Quantity (only for edit mode) -->
          <div v-if="isEditMode">
            <label for="availableQuantity" class="form-label">Available Quantity</label>
            <input
              id="availableQuantity"
              v-model.number="book.availableQuantity"
              type="number"
              min="0"
              :max="book.quantity"
              class="form-input"
            />
          </div>
        </div>
        
        <!-- Description -->
        <div>
          <label for="description" class="form-label">Description</label>
          <textarea
            id="description"
            v-model="book.description"
            rows="4"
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
            {{ isEditMode ? 'Update Book' : 'Add Book' }}
          </button>
        </div>
      </form>
    </BaseCard>
  </div>
</template>