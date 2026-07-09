<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';

interface DashboardData {
  totalBooks: number;
  totalMembers: number;
  borrowedBooks: number;
  overdueBooks: number;
  categoriesDistribution: {
    name: string;
    book_count: number;
  }[];
  recentBorrowings: {
    id: number;
    borrow_date: string;
    due_date: string;
    status: string;
    book_title: string;
    member_name: string;
  }[];
  popularBooks: {
    title: string;
    author: string;
    borrow_count: number;
  }[];
}

const dashboardData = ref<DashboardData | null>(null);
const loading = ref(true);
const error = ref<string | null>(null);

const fetchDashboardData = async () => {
  try {
    loading.value = true;
    const response = await axios.get('http://localhost:3000/api/dashboard');
    dashboardData.value = response.data;
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
    error.value = 'Failed to load dashboard data. Please try again later.';
  } finally {
    loading.value = false;
  }
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString();
};

const statusClass = (status: string) => {
  switch (status) {
    case 'borrowed': return 'status-borrowed';
    case 'returned': return 'status-returned';
    case 'overdue': return 'status-overdue';
    default: return '';
  }
};

onMounted(() => {
  fetchDashboardData();
});
</script>

<template>
  <div class="dashboard">
    <h1>Dashboard</h1>
    
    <div v-if="loading" class="loading-container">
      <div class="loading-spinner"></div>
      <p>Loading dashboard data...</p>
    </div>
    
    <div v-else-if="error" class="alert alert-error">{{ error }}</div>
    
    <div v-else-if="dashboardData" class="dashboard-content">
      <!-- Statistics Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon books-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
          </div>
          <div class="stat-info">
            <h3>{{ dashboardData.totalBooks }}</h3>
            <p>Total Books</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon members-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <div class="stat-info">
            <h3>{{ dashboardData.totalMembers }}</h3>
            <p>Total Members</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon borrowed-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 8h14"></path>
              <path d="M5 12h14"></path>
              <path d="M5 16h14"></path>
              <path d="M3 21h18"></path>
              <path d="M3 3h18"></path>
            </svg>
          </div>
          <div class="stat-info">
            <h3>{{ dashboardData.borrowedBooks }}</h3>
            <p>Borrowed Books</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon overdue-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
          </div>
          <div class="stat-info">
            <h3>{{ dashboardData.overdueBooks }}</h3>
            <p>Overdue Books</p>
          </div>
        </div>
      </div>
      
      <!-- Recent Borrowings & Popular Books -->
      <div class="dashboard-row">
        <div class="card">
          <div class="card-header">
            <h2>Recent Borrowings</h2>
          </div>
          <div class="card-body">
            <div v-if="dashboardData.recentBorrowings.length === 0" class="empty-state">
              <p>No recent borrowings to display</p>
            </div>
            <table v-else class="table">
              <thead>
                <tr>
                  <th>Book Title</th>
                  <th>Member</th>
                  <th>Borrow Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="borrowing in dashboardData.recentBorrowings" :key="borrowing.id">
                  <td>{{ borrowing.book_title }}</td>
                  <td>{{ borrowing.member_name }}</td>
                  <td>{{ formatDate(borrowing.borrow_date) }}</td>
                  <td>
                    <span :class="['status-badge', statusClass(borrowing.status)]">
                      {{ borrowing.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        <div class="card">
          <div class="card-header">
            <h2>Popular Books</h2>
          </div>
          <div class="card-body">
            <div v-if="dashboardData.popularBooks.length === 0" class="empty-state">
              <p>No data available</p>
            </div>
            <table v-else class="table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Author</th>
                  <th>Borrows</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(book, index) in dashboardData.popularBooks" :key="index">
                  <td>{{ book.title }}</td>
                  <td>{{ book.author }}</td>
                  <td>{{ book.borrow_count }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <!-- Categories Distribution -->
      <div class="card">
        <div class="card-header">
          <h2>Categories Distribution</h2>
        </div>
        <div class="card-body">
          <div v-if="dashboardData.categoriesDistribution.length === 0" class="empty-state">
            <p>No categories data available</p>
          </div>
          <div v-else class="categories-distribution">
            <div v-for="category in dashboardData.categoriesDistribution" :key="category.name" class="category-item">
              <div class="category-name">{{ category.name }}</div>
              <div class="category-bar-container">
                <div 
                  class="category-bar" 
                  :style="{ width: `${Math.min(100, (category.book_count / dashboardData.totalBooks) * 100)}%` }"
                ></div>
              </div>
              <div class="category-count">{{ category.book_count }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dashboard {
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-content {
  animation: fadeIn 0.3s ease-in-out;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-4);
  margin-bottom: var(--space-6);
}

.stat-card {
  background-color: white;
  border-radius: var(--border-radius-lg);
  padding: var(--space-4);
  box-shadow: var(--shadow);
  display: flex;
  align-items: center;
  transition: transform var(--transition-fast) ease, box-shadow var(--transition-fast) ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: var(--space-4);
}

.stat-icon svg {
  width: 24px;
  height: 24px;
  color: white;
}

.books-icon {
  background-color: var(--primary);
}

.members-icon {
  background-color: var(--secondary);
}

.borrowed-icon {
  background-color: var(--accent);
}

.overdue-icon {
  background-color: var(--error);
}

.stat-info h3 {
  font-size: var(--font-size-2xl);
  font-weight: 600;
  margin: 0;
  line-height: 1.2;
}

.stat-info p {
  margin: 0;
  color: var(--neutral-500);
  font-size: var(--font-size-sm);
}

.dashboard-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--space-6);
  margin-bottom: var(--space-6);
}

.status-badge {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: var(--border-radius);
  font-size: var(--font-size-xs);
  font-weight: 500;
  text-transform: capitalize;
}

.status-borrowed {
  background-color: rgba(67, 97, 238, 0.1);
  color: var(--primary);
}

.status-returned {
  background-color: rgba(45, 198, 83, 0.1);
  color: var(--success);
}

.status-overdue {
  background-color: rgba(230, 57, 70, 0.1);
  color: var(--error);
}

.categories-distribution {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.category-item {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.category-name {
  width: 120px;
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.category-bar-container {
  flex: 1;
  height: 8px;
  background-color: var(--neutral-200);
  border-radius: var(--border-radius);
  overflow: hidden;
}

.category-bar {
  height: 100%;
  background-color: var(--primary);
  border-radius: var(--border-radius);
  transition: width 0.5s ease-in-out;
}

.category-count {
  width: 40px;
  text-align: right;
  color: var(--neutral-600);
  font-size: var(--font-size-sm);
  font-weight: 500;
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
  justify-content: center;
  align-items: center;
  padding: var(--space-8);
  color: var(--neutral-500);
  font-style: italic;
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
  .dashboard-row {
    grid-template-columns: 1fr;
  }
  
  .stat-card {
    padding: var(--space-3);
  }
}
</style>