<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useBooksStore, useCategoriesStore } from '../../stores';
import BookCard from '../../components/BookCard.vue';

const booksStore = useBooksStore();
const categoriesStore = useCategoriesStore();

const searchQuery = ref('');
const selectedCategory = ref('');
const loading = computed(() => booksStore.loading);
const books = computed(() => booksStore.books);
const categories = computed(() => categoriesStore.categories);

const filteredBooks = computed(() => {
  if (!selectedCategory.value) {
    return books.value;
  }
  return books.value.filter(book => book.category_id == selectedCategory.value);
});

onMounted(async () => {
  try {
    await Promise.all([
      booksStore.fetchBooks(),
      categoriesStore.fetchCategories()
    ]);
  } catch (error) {
    console.error('Error initializing book list:', error);
  }
});

const handleSearch = async () => {
  if (searchQuery.value.trim()) {
    await booksStore.searchBooks(searchQuery.value.trim());
  } else {
    await booksStore.fetchBooks();
  }
};

const clearSearch = async () => {
  searchQuery.value = '';
  selectedCategory.value = '';
  await booksStore.fetchBooks();
};
</script>

<template>
  <div class="books-list">
    <div class="header-actions">
      <h1>Books</h1>
      <router-link to="/books/new" class="btn btn-primary">Add New Book</router-link>
    </div>
    
    <div class="filters-container">
      <div class="search-container">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search books..." 
          class="form-control"
          @keyup.enter="handleSearch"
        />
        <button class="btn btn-primary" @click="handleSearch">Search</button>
        <button v-if="searchQuery" class="btn btn-outline" @click="clearSearch">Clear</button>
      </div>
      
      <div class="category-filter">
        <select v-model="selectedCategory" class="form-control">
          <option value="">All Categories</option>
          <option 
            v-for="category in categories" 
            :key="category.id" 
            :value="category.id"
          >
            {{ category.name }}
          </option>
        </select>
      </div>
    </div>
    
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <p>Loading books...</p>
    </div>
    
    <div v-else-if="booksStore.error" class="alert alert-error">
      {{ booksStore.error }}
    </div>
    
    <div v-else-if="filteredBooks.length === 0" class="empty-state">
      <div class="empty-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
        </svg>
      </div>
      <h3>No books found</h3>
      <p v-if="searchQuery">No books match your search criteria. Try different keywords.</p>
      <p v-else-if="selectedCategory">No books in the selected category.</p>
      <p v-else>There are no books in the library yet.</p>
      <router-link to="/books/new" class="btn btn-primary">Add a Book</router-link>
    </div>
    
    <div v-else class="books-grid">
      <BookCard 
        v-for="book in filteredBooks" 
        :key="book.id" 
        :book="book" 
      />
    </div>
  </div>
</template>

<style scoped>
.books-list {
  max-width: 1200px;
  margin: 0 auto;
}

.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-6);
}

.filters-container {
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-6);
  flex-wrap: wrap;
}

.search-container {
  display: flex;
  gap: var(--space-2);
  flex: 1;
}

.category-filter {
  width: 200px;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--space-6);
  animation: fadeIn 0.3s ease-in-out;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-12);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid var(--neutral-200);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: var(--space-4);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-12);
  text-align: center;
}

.empty-icon {
  color: var(--neutral-300);
  margin-bottom: var(--space-4);
}

.empty-state h3 {
  margin-bottom: var(--space-2);
}

.empty-state p {
  margin-bottom: var(--space-6);
  color: var(--neutral-500);
  max-width: 400px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .filters-container {
    flex-direction: column;
  }
  
  .category-filter {
    width: 100%;
  }
  
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  }
}
</style>