<template>
  <div class="min-h-screen bg-gray-950">
    <Navbar />
    <router-view />
    <footer class="border-t border-gray-800 text-center py-6 text-gray-500 text-sm mt-12">
      🏎️ F1 Live Hub — For personal use only
    </footer>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>
