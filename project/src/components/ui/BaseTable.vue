<script setup lang="ts">
defineProps<{
  headers: string[]
  loading?: boolean
}>()
</script>

<template>
  <div class="overflow-x-auto shadow rounded-lg">
    <table class="min-w-full divide-y divide-gray-200">
      <thead class="bg-gray-50">
        <tr>
          <th
            v-for="(header, index) in headers"
            :key="index"
            class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
          >
            {{ header }}
          </th>
          <th v-if="$slots.actions" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody v-if="loading" class="bg-white divide-y divide-gray-200">
        <tr>
          <td :colspan="headers.length + ($slots.actions ? 1 : 0)" class="px-6 py-4">
            <div class="flex justify-center items-center">
              <svg class="animate-spin h-5 w-5 text-primary-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span class="ml-2">Loading...</span>
            </div>
          </td>
        </tr>
      </tbody>
      <tbody v-else-if="$slots.default" class="bg-white divide-y divide-gray-200">
        <slot></slot>
      </tbody>
      <tbody v-else class="bg-white divide-y divide-gray-200">
        <tr>
          <td :colspan="headers.length + ($slots.actions ? 1 : 0)" class="px-6 py-4 text-center text-sm text-gray-500">
            No data available
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>