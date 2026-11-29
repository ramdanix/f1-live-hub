<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-black mb-2">📅 Race <span class="text-red-500">Schedule</span></h1>
    <p class="text-gray-400 mb-8 text-sm">Jadwal Formula 1 musim {{ season }} — Data dari Jolpica API</p>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="bg-red-900/40 border border-red-600 text-red-400 rounded-lg px-4 py-3">
      ⚠️ {{ error }}
    </div>

    <!-- Race List -->
    <div v-else class="space-y-3">
      <div
        v-for="(race, i) in races"
        :key="race.round"
        class="bg-gray-900 border rounded-xl px-5 py-4 flex items-center gap-4 transition-all"
        :class="getRaceStatus(race) === 'done'
          ? 'border-gray-800 opacity-60'
          : getRaceStatus(race) === 'next'
          ? 'border-red-500 shadow-lg shadow-red-900/30'
          : 'border-gray-800 hover:border-gray-600'"
      >
        <!-- Round badge -->
        <div class="text-center min-w-[48px]">
          <div class="text-xs text-gray-500 uppercase">Rd</div>
          <div class="text-2xl font-black" :class="getRaceStatus(race) === 'next' ? 'text-red-500' : 'text-gray-400'">
            {{ race.round }}
          </div>
        </div>

        <!-- Country flag + name -->
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span v-if="getRaceStatus(race) === 'next'" class="text-xs bg-red-600 text-white px-2 py-0.5 rounded-full font-bold uppercase">
              🔴 Next Race
            </span>
            <span v-if="getRaceStatus(race) === 'done'" class="text-xs text-gray-600 uppercase">Selesai</span>
          </div>
          <div class="font-bold text-lg leading-tight">{{ race.raceName }}</div>
          <div class="text-gray-500 text-sm">📍 {{ race.Circuit.circuitName }}, {{ race.Circuit.Location.country }}</div>
        </div>

        <!-- Date -->
        <div class="text-right min-w-[120px]">
          <div class="font-bold text-white">{{ formatDate(race.date) }}</div>
          <div class="text-gray-500 text-xs">{{ race.time ? formatTime(race.time) : '' }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const season = new Date().getFullYear()
const races = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch(`https://api.jolpi.ca/ergast/f1/${season}.json`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    races.value = data.MRData.RaceTable.Races
  } catch (e) {
    error.value = `Gagal memuat jadwal: ${e.message}`
  } finally {
    loading.value = false
  }
})

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

function formatTime(timeStr) {
  // timeStr: "13:00:00Z"
  return timeStr.replace('Z', '') + ' UTC'
}

function getRaceStatus(race) {
  const raceDate = new Date(race.date + 'T' + (race.time || '00:00:00Z'))
  const now = new Date()
  if (raceDate < now) return 'done'

  // Find the nearest future race
  const futureRaces = races.value.filter(r => {
    const d = new Date(r.date + 'T' + (r.time || '00:00:00Z'))
    return d >= now
  })
  if (futureRaces.length && futureRaces[0].round === race.round) return 'next'
  return 'upcoming'
}
</script>
