<script setup lang="ts">
defineProps<{
  title?: string
  noPadding?: boolean
}>()
</script>

<template>
  <div class="card overflow-hidden animate-fade-in">
    <div v-if="title" class="mb-4">
      <h3 class="text-lg font-medium text-gray-900">{{ title }}</h3>
    </div>
    <div :class="{ 'p-0': noPadding }">
      <slot></slot>
    </div>
  </div>
</template>