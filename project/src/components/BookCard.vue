<script setup lang="ts">
defineProps({
  book: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <div class="book-card">
    <div class="book-cover">
      <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
    </div>
    <div class="book-info">
      <h3 class="book-title">{{ book.title }}</h3>
      <p class="book-author">{{ book.author }}</p>
      <div class="book-metadata">
        <span v-if="book.category_name" class="book-category">{{ book.category_name }}</span>
        <span v-if="book.publication_year" class="book-year">{{ book.publication_year }}</span>
      </div>
      <div class="book-availability">
        <span :class="{'available': book.available_copies > 0, 'unavailable': book.available_copies === 0}">
          {{ book.available_copies }} of {{ book.total_copies }} available
        </span>
      </div>
    </div>
    <div class="book-actions">
      <router-link :to="`/books/${book.id}`" class="btn btn-primary">Details</router-link>
    </div>
  </div>
</template>

<style scoped>
.book-card {
  background-color: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  transition: transform var(--transition-fast) ease, box-shadow var(--transition-fast) ease;
}

.book-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.book-cover {
  height: 160px;
  background-color: var(--primary-light);
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
}

.book-info {
  padding: var(--space-4);
  flex: 1;
}

.book-title {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-1);
  font-weight: 600;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.book-author {
  color: var(--neutral-600);
  margin-bottom: var(--space-2);
  font-size: var(--font-size-base);
}

.book-metadata {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
  flex-wrap: wrap;
}

.book-category, .book-year {
  font-size: var(--font-size-xs);
  background-color: var(--neutral-100);
  padding: 0.2rem 0.5rem;
  border-radius: var(--border-radius);
  color: var(--neutral-700);
}

.book-category {
  background-color: rgba(67, 97, 238, 0.1);
  color: var(--primary);
}

.book-year {
  background-color: rgba(45, 198, 83, 0.1);
  color: var(--success);
}

.book-availability {
  font-size: var(--font-size-sm);
  margin-bottom: var(--space-2);
}

.available {
  color: var(--success);
}

.unavailable {
  color: var(--error);
}

.book-actions {
  padding: var(--space-4);
  border-top: 1px solid var(--neutral-200);
  text-align: right;
}
</style>