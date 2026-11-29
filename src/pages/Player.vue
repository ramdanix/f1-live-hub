<template>
  <div class="max-w-7xl mx-auto px-4 py-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4">
      <div>
        <h1 class="text-2xl font-black flex items-center gap-2">
          📺 <span class="text-red-500">BitTV / Duktek Live Watch</span>
        </h1>
        <p class="text-xs text-gray-400">Full BitTV interface — 100% working streams and official layout.</p>
      </div>
      <span class="text-xs bg-red-600/25 text-red-400 border border-red-500/40 px-3 py-1 rounded-full font-bold animate-pulse">
        🔴 LIVE DUKTEK STREAM
      </span>
    </div>

    <!-- Full BitTV Embedded Container -->
    <div class="relative bg-black rounded-2xl overflow-hidden shadow-2xl border border-gray-800 w-full" style="height: 780px;">
      <iframe
        src="https://pd3-main-duktek.blogspot.com"
        class="w-full h-full border-0"
        allowfullscreen
        allow="autoplay; fullscreen; encrypted-media"
      />
    </div>
  </div>
</template>

<script setup>
// Full BitTV / Duktek embed mode as requested
</script>
