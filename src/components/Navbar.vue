<template>
  <nav class="bg-gray-900 border-b border-red-600 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
      <!-- Logo -->
      <router-link to="/" class="flex items-center gap-2">
        <span class="text-red-500 text-2xl font-black tracking-tighter">F1</span>
        <span class="text-white font-bold text-lg">Live Hub</span>
      </router-link>

      <!-- Nav Links -->
      <div class="flex items-center gap-1">
        <router-link
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="px-4 py-2 rounded text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800 transition-colors"
          active-class="text-white bg-red-600 hover:bg-red-700"
        >
          {{ link.label }}
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script setup>
const links = [
  { to: '/', label: '🏠 Home' },
  { to: '/player', label: '📺 Live Watch' },
  { to: '/schedule', label: '📅 Schedule' },
  { to: '/standings', label: '🏆 Standings' },
]
</script>
