<template>
  <div class="max-w-7xl mx-auto px-4 py-12">
    <!-- Hero -->
    <div class="text-center mb-16">
      <div class="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
        🔴 Live Now
      </div>
      <h1 class="text-5xl font-black mb-4">
        <span class="text-red-500">F1</span> Live Hub
      </h1>
      <p class="text-gray-400 text-lg max-w-xl mx-auto">
        Tonton Formula 1 secara live, cek jadwal race, dan pantau klasemen pembalap.
      </p>
      <router-link
        to="/player"
        class="inline-block mt-8 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 rounded-lg text-lg transition-colors"
      >
        🎬 Tonton Sekarang
      </router-link>
    </div>

    <!-- Quick Links -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <router-link
        v-for="card in cards"
        :key="card.to"
        :to="card.to"
        class="bg-gray-900 border border-gray-800 hover:border-red-600 rounded-xl p-6 transition-all group"
      >
        <div class="text-4xl mb-3">{{ card.icon }}</div>
        <h2 class="text-xl font-bold mb-1 group-hover:text-red-400 transition-colors">{{ card.title }}</h2>
        <p class="text-gray-500 text-sm">{{ card.desc }}</p>
      </router-link>
    </div>
  </div>
</template>

<script setup>
const cards = [
  { to: '/player', icon: '📺', title: 'Live Player', desc: 'Play stream F1 via URL M3U8/HLS yang kamu supply' },
  { to: '/schedule', icon: '📅', title: 'Race Schedule', desc: 'Jadwal lengkap F1 2025 dari Jolpica API' },
  { to: '/standings', icon: '🏆', title: 'Standings', desc: 'Klasemen pembalap & konstruktor terkini' },
]
</script>
