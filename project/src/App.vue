<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterView } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Sidebar from './components/Sidebar.vue';

const isSidebarOpen = ref(true);

const toggleSidebar = () => {
  isSidebarOpen.value = !isSidebarOpen.value;
};

onMounted(() => {
  // Check screen size on initial load
  if (window.innerWidth < 768) {
    isSidebarOpen.value = false;
  }
  
  // Listen for window resize to toggle sidebar automatically
  window.addEventListener('resize', () => {
    if (window.innerWidth < 768) {
      isSidebarOpen.value = false;
    } else {
      isSidebarOpen.value = true;
    }
  });
});
</script>

<template>
  <div class="app-container">
    <Navbar @toggle-sidebar="toggleSidebar" />
    <div class="main-container">
      <Sidebar :is-open="isSidebarOpen" />
      <main :class="{ 'sidebar-open': isSidebarOpen }" class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style>
:root {
  /* Color system */
  --primary: #4361EE;
  --primary-light: #4CC9F0;
  --primary-dark: #3A0CA3;
  --secondary: #0CC9C1;
  --accent: #FB8500;
  --success: #2DC653;
  --warning: #F9C74F;
  --error: #E63946;
  --neutral-50: #F8FAFC;
  --neutral-100: #F1F5F9;
  --neutral-200: #E2E8F0;
  --neutral-300: #CBD5E1;
  --neutral-400: #94A3B8;
  --neutral-500: #64748B;
  --neutral-600: #475569;
  --neutral-700: #334155;
  --neutral-800: #1E293B;
  --neutral-900: #0F172A;
  
  /* Spacing system (based on 8px) */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem;  /* 40px */
  --space-12: 3rem;    /* 48px */
  --space-16: 4rem;    /* 64px */
  
  /* Typography */
  --font-family: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  --font-size-xs: 0.75rem;    /* 12px */
  --font-size-sm: 0.875rem;   /* 14px */
  --font-size-base: 1rem;     /* 16px */
  --font-size-lg: 1.125rem;   /* 18px */
  --font-size-xl: 1.25rem;    /* 20px */
  --font-size-2xl: 1.5rem;    /* 24px */
  --font-size-3xl: 1.875rem;  /* 30px */
  --font-size-4xl: 2.25rem;   /* 36px */
  
  /* Other variables */
  --border-radius-sm: 0.25rem;  /* 4px */
  --border-radius: 0.375rem;    /* 6px */
  --border-radius-md: 0.5rem;   /* 8px */
  --border-radius-lg: 0.75rem;  /* 12px */
  --border-radius-xl: 1rem;     /* 16px */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  
  /* Animation */
  --transition-fast: 150ms;
  --transition-normal: 250ms;
  --transition-slow: 350ms;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family);
  color: var(--neutral-800);
  background-color: var(--neutral-100);
  line-height: 1.5;
  font-size: var(--font-size-base);
  min-height: 100vh;
  margin: 0;
  padding: 0;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-container {
  display: flex;
  flex: 1;
  position: relative;
}

.content {
  flex: 1;
  padding: var(--space-6);
  transition: margin-left var(--transition-normal) ease;
  margin-left: 0;
  width: 100%;
}

.content.sidebar-open {
  margin-left: 250px;
}

@media (max-width: 768px) {
  .content.sidebar-open {
    margin-left: 0;
  }
}

/* Typography */
h1, h2, h3, h4, h5, h6 {
  color: var(--neutral-900);
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: var(--space-4);
}

h1 {
  font-size: var(--font-size-3xl);
}

h2 {
  font-size: var(--font-size-2xl);
}

h3 {
  font-size: var(--font-size-xl);
}

a {
  color: var(--primary);
  text-decoration: none;
  transition: color var(--transition-fast) ease;
}

a:hover {
  color: var(--primary-dark);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius);
  padding: var(--space-2) var(--space-4);
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast) ease;
  border: none;
  font-size: var(--font-size-base);
}

.btn:focus {
  outline: 2px solid var(--primary-light);
  outline-offset: 2px;
}

.btn-primary {
  background-color: var(--primary);
  color: white;
}

.btn-primary:hover {
  background-color: var(--primary-dark);
}

.btn-secondary {
  background-color: var(--secondary);
  color: white;
}

.btn-secondary:hover {
  background-color: #0ab6af; /* Darker shade of secondary */
}

.btn-accent {
  background-color: var(--accent);
  color: white;
}

.btn-accent:hover {
  background-color: #e07800; /* Darker shade of accent */
}

.btn-success {
  background-color: var(--success);
  color: white;
}

.btn-success:hover {
  background-color: #25a846; /* Darker shade of success */
}

.btn-danger {
  background-color: var(--error);
  color: white;
}

.btn-danger:hover {
  background-color: #cf3341; /* Darker shade of error */
}

.btn-outline {
  background-color: transparent;
  border: 1px solid var(--primary);
  color: var(--primary);
}

.btn-outline:hover {
  background-color: var(--primary);
  color: white;
}

/* Form elements */
.form-group {
  margin-bottom: var(--space-4);
}

.form-label {
  display: block;
  margin-bottom: var(--space-2);
  font-weight: 500;
  color: var(--neutral-700);
}

.form-control {
  width: 100%;
  padding: var(--space-2) var(--space-3);
  border-radius: var(--border-radius);
  border: 1px solid var(--neutral-300);
  font-size: var(--font-size-base);
  transition: border-color var(--transition-fast) ease, box-shadow var(--transition-fast) ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(67, 97, 238, 0.15);
}

/* Card */
.card {
  background-color: white;
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.card-header {
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--neutral-200);
}

.card-body {
  padding: var(--space-6);
}

.card-footer {
  padding: var(--space-4) var(--space-6);
  border-top: 1px solid var(--neutral-200);
}

/* Table */
.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: var(--space-3) var(--space-4);
  text-align: left;
  border-bottom: 1px solid var(--neutral-200);
}

.table th {
  font-weight: 600;
  color: var(--neutral-700);
  background-color: var(--neutral-100);
}

.table tr:hover {
  background-color: var(--neutral-50);
}

/* Alert */
.alert {
  padding: var(--space-4);
  border-radius: var(--border-radius);
  margin-bottom: var(--space-4);
}

.alert-success {
  background-color: rgba(45, 198, 83, 0.1);
  border-left: 4px solid var(--success);
  color: var(--success);
}

.alert-warning {
  background-color: rgba(249, 199, 79, 0.1);
  border-left: 4px solid var(--warning);
  color: #b48d23;
}

.alert-error {
  background-color: rgba(230, 57, 70, 0.1);
  border-left: 4px solid var(--error);
  color: var(--error);
}

.alert-info {
  background-color: rgba(76, 201, 240, 0.1);
  border-left: 4px solid var(--primary-light);
  color: var(--primary);
}

/* Utilities */
.container {
  width: 100%;
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding-left: var(--space-4);
  padding-right: var(--space-4);
}

.row {
  display: flex;
  flex-wrap: wrap;
  margin-left: -0.5rem;
  margin-right: -0.5rem;
}

.col {
  flex: 1 1 0%;
  padding: 0 0.5rem;
}

/* Animation classes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-normal) ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform var(--transition-normal) ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}

/* Responsive utilities */
@media (max-width: 640px) {
  .hidden-sm {
    display: none;
  }
  
  h1 {
    font-size: var(--font-size-2xl);
  }
  
  h2 {
    font-size: var(--font-size-xl);
  }
  
  .card-body, .card-header, .card-footer {
    padding: var(--space-4);
  }
  
  .content {
    padding: var(--space-4);
  }
}

@media (min-width: 641px) and (max-width: 1024px) {
  .hidden-md {
    display: none;
  }
}

@media (min-width: 1025px) {
  .hidden-lg {
    display: none;
  }
}
</style>