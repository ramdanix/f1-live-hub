<template>
  <div class="max-w-5xl mx-auto px-4 py-10">
    <h1 class="text-3xl font-black mb-2">🏆 Driver <span class="text-red-500">Standings</span></h1>
    <p class="text-gray-400 mb-6 text-sm">Klasemen pembalap F1 {{ season }} — Data dari Jolpica API</p>

    <!-- Tab -->
    <div class="flex gap-2 mb-8">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
        class="px-5 py-2 rounded-lg font-bold text-sm transition-colors"
        :class="activeTab === tab.key
          ? 'bg-red-600 text-white'
          : 'bg-gray-800 text-gray-400 hover:text-white'"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="bg-red-900/40 border border-red-600 text-red-400 rounded-lg px-4 py-3">
      ⚠️ {{ error }}
    </div>

    <!-- Driver Standings -->
    <div v-else-if="activeTab === 'drivers'" class="space-y-2">
      <div
        v-for="d in driverStandings"
        :key="d.position"
        class="bg-gray-900 border border-gray-800 rounded-xl px-5 py-4 flex items-center gap-4 hover:border-gray-600 transition-all"
        :class="d.position === '1' ? 'border-yellow-500/50 bg-yellow-900/10' : ''"
      >
        <!-- Position -->
        <div class="text-2xl font-black min-w-[40px]" :class="medalColor(d.position)">
          {{ medalIcon(d.position) || d.position }}
        </div>

        <!-- Driver Info -->
        <div class="flex-1">
          <div class="font-bold text-lg">
            {{ d.Driver.givenName }} {{ d.Driver.familyName }}
          </div>
          <div class="text-gray-500 text-sm">
            {{ d.Constructors[0]?.name || '—' }}
          </div>
        </div>

        <!-- Nationality -->
        <div class="text-gray-500 text-sm hidden sm:block">{{ d.Driver.nationality }}</div>

        <!-- Points -->
        <div class="text-right">
          <div class="text-2xl font-black text-white">{{ d.points }}</div>
          <div class="text-xs text-gray-500">pts</div>
        </div>
      </div>
    </div>

    <!-- Constructor Standings -->
    <div v-else class="space-y-2">
      <div
        v-for="c in constructorStandings"
        :key="c.position"
        class="bg-gray-900 border border-gray-800 rounded-xl px-5 py-4 flex items-center gap-4 hover:border-gray-600 transition-all"
        :class="c.position === '1' ? 'border-yellow-500/50 bg-yellow-900/10' : ''"
      >
        <div class="text-2xl font-black min-w-[40px]" :class="medalColor(c.position)">
          {{ medalIcon(c.position) || c.position }}
        </div>
        <div class="flex-1 font-bold text-lg">{{ c.Constructor.name }}</div>
        <div class="text-gray-500 text-sm hidden sm:block">{{ c.Constructor.nationality }}</div>
        <div class="text-right">
          <div class="text-2xl font-black text-white">{{ c.points }}</div>
          <div class="text-xs text-gray-500">pts</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const season = new Date().getFullYear()
const tabs = [
  { key: 'drivers', label: '👤 Pembalap' },
  { key: 'constructors', label: '🏎️ Konstruktor' },
]
const activeTab = ref('drivers')
const driverStandings = ref([])
const constructorStandings = ref([])
const loading = ref(true)
const error = ref('')

async function fetchStandings() {
  loading.value = true
  error.value = ''
  try {
    const [drRes, coRes] = await Promise.all([
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/driverStandings.json`),
      fetch(`https://api.jolpi.ca/ergast/f1/${season}/constructorStandings.json`),
    ])
    if (!drRes.ok || !coRes.ok) throw new Error('API error')
    const drData = await drRes.json()
    const coData = await coRes.json()
    driverStandings.value = drData.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || []
    constructorStandings.value = coData.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || []
  } catch (e) {
    error.value = `Gagal memuat klasemen: ${e.message}`
  } finally {
    loading.value = false
  }
}

onMounted(fetchStandings)

function medalIcon(pos) {
  return { '1': '🥇', '2': '🥈', '3': '🥉' }[pos] || null
}
function medalColor(pos) {
  return { '1': 'text-yellow-400', '2': 'text-gray-300', '3': 'text-amber-600' }[pos] || 'text-gray-500'
}
</script>
