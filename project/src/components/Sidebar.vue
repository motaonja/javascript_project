<script setup lang="ts">
import { ref } from 'vue';

defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
});

const menuItems = [
  {
    name: 'Dashboard',
    path: '/',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
  },
  {
    name: 'Books',
    path: '/books',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>'
  },
  {
    name: 'Categories',
    path: '/categories',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path></svg>'
  },
  {
    name: 'Members',
    path: '/members',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
  },
  {
    name: 'Borrowings',
    path: '/borrowings',
    icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14"></path><path d="M5 12h14"></path><path d="M5 16h14"></path><path d="M3 21h18"></path><path d="M3 3h18"></path></svg>'
  }
];
</script>

<template>
  <aside :class="['sidebar', { 'sidebar-open': isOpen }]">
    <div class="sidebar-content">
      <nav class="sidebar-menu">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="sidebar-menu-item"
          active-class="active"
          exact-active-class="active"
        >
          <span class="sidebar-menu-icon" v-html="item.icon"></span>
          <span class="sidebar-menu-text">{{ item.name }}</span>
        </router-link>
      </nav>
      
      <div class="sidebar-footer">
        <div class="sidebar-info">
          <p class="version">Library Manager v1.0</p>
        </div>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 250px;
  height: 100vh;
  background-color: white;
  border-right: 1px solid var(--neutral-200);
  z-index: 90;
  padding-top: 60px;
  transform: translateX(-100%);
  transition: transform var(--transition-normal) ease;
  overflow-y: auto;
}

.sidebar-open {
  transform: translateX(0);
}

.sidebar-content {
  display: flex;
  flex-direction: column;
  height: calc(100% - 60px);
}

.sidebar-menu {
  padding: var(--space-4) var(--space-2);
  flex: 1;
}

.sidebar-menu-item {
  display: flex;
  align-items: center;
  padding: var(--space-3) var(--space-4);
  color: var(--neutral-700);
  text-decoration: none;
  border-radius: var(--border-radius);
  margin-bottom: var(--space-1);
  transition: all var(--transition-fast) ease;
}

.sidebar-menu-item:hover {
  background-color: var(--neutral-100);
  color: var(--primary);
}

.sidebar-menu-item.active {
  background-color: rgba(67, 97, 238, 0.1);
  color: var(--primary);
  font-weight: 500;
}

.sidebar-menu-icon {
  margin-right: var(--space-3);
  display: flex;
  align-items: center;
  justify-content: center;
}

.sidebar-menu-icon svg {
  width: 20px;
  height: 20px;
}

.sidebar-footer {
  padding: var(--space-4);
  border-top: 1px solid var(--neutral-200);
}

.sidebar-info {
  font-size: var(--font-size-xs);
  color: var(--neutral-500);
  text-align: center;
}

.version {
  margin: 0;
}

@media (min-width: 769px) {
  .sidebar-open {
    transform: translateX(0);
  }
}
</style>