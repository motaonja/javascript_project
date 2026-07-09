<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const props = defineProps<{
  isOpen: boolean
}>()

const router = useRouter()
const route = useRoute()

const isActive = (routeName: string) => {
  return route.name === routeName || route.path.startsWith(`/${routeName}`)
}

const sidebarClass = computed(() => {
  return props.isOpen ? 'translate-x-0' : '-translate-x-full'
})
</script>

<template>
  <aside
    class="bg-primary-800 text-white w-64 fixed inset-y-0 left-0 transform transition-transform duration-300 ease-in-out z-20"
    :class="sidebarClass"
  >
    <div class="h-16 flex items-center justify-center border-b border-primary-700">
      <h2 class="text-xl font-bold">Library System</h2>
    </div>
    
    <nav class="mt-5 px-2">
      <router-link
        to="/"
        class="group flex items-center px-4 py-3 text-sm rounded-md transition-colors"
        :class="isActive('dashboard') ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'"
      >
        <svg
          class="mr-3 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
        Dashboard
      </router-link>
      
      <router-link
        to="/books"
        class="mt-1 group flex items-center px-4 py-3 text-sm rounded-md transition-colors"
        :class="isActive('books') ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'"
      >
        <svg
          class="mr-3 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
        Books
      </router-link>
      
      <router-link
        to="/users"
        class="mt-1 group flex items-center px-4 py-3 text-sm rounded-md transition-colors"
        :class="isActive('users') ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'"
      >
        <svg
          class="mr-3 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
        Users
      </router-link>
      
      <router-link
        to="/loans"
        class="mt-1 group flex items-center px-4 py-3 text-sm rounded-md transition-colors"
        :class="isActive('loans') ? 'bg-primary-700 text-white' : 'text-primary-100 hover:bg-primary-700'"
      >
        <svg
          class="mr-3 h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
          />
        </svg>
        Loans
      </router-link>
      
      <div class="mt-10 pt-6 border-t border-primary-700">
        <router-link
          to="/settings"
          class="group flex items-center px-4 py-3 text-sm rounded-md text-primary-100 hover:bg-primary-700"
        >
          <svg
            class="mr-3 h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          Settings
        </router-link>
      </div>
    </nav>
  </aside>
</template>