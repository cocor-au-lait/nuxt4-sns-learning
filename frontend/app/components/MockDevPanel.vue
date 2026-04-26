<script setup lang="ts">
import type { MockConfig } from '~/types'

const apiFetch = useApiFetch()
const isOpen = ref(false)

const { data: config } = useFetch<MockConfig>('/mock/config', { $fetch: apiFetch })

const applyConfig = async () => {
  if (!config.value) return
  config.value = await apiFetch<MockConfig>('/mock/config', {
    method: 'POST',
    body: config.value,
  })
}
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 font-mono text-xs">
    <button
      class="bg-gray-800 text-white px-3 py-1.5 rounded-full shadow-lg"
      @click="isOpen = !isOpen"
    >
      🛠 Mock
    </button>

    <div
      v-if="isOpen && config"
      class="bg-gray-900 text-white rounded-xl shadow-xl p-4 mt-2 w-56 space-y-3"
    >
      <div>
        <label class="block mb-1 text-gray-400">遅延 {{ config.delayMs }}ms</label>
        <input
          v-model.number="config.delayMs"
          type="range"
          min="0"
          max="3000"
          step="100"
          class="w-full"
          @change="applyConfig"
        >
      </div>
      <div>
        <label class="block mb-1 text-gray-400">エラー率 {{ Math.round(config.errorRate * 100) }}%</label>
        <input
          v-model.number="config.errorRate"
          type="range"
          min="0"
          max="1"
          step="0.05"
          class="w-full"
          @change="applyConfig"
        >
      </div>
    </div>
  </div>
</template>
