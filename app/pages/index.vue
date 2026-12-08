<script setup lang="ts">
import type { Run } from '#shared/types/run'

const { data: runs } = await useFetch<Run[]>('/api/runs', {
  default: () => [],
})
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold text-orange-500">RunLog</h1>
  <p v-if="runs.length === 0" class="text-slate-400">Aucune sortie pour l'instant.</p>
  <div class="grid max-w-3xl gap-4 sm:grid-cols-2">
    <RunCard v-for="run in runs" :key="run.id" :run="run" />
  </div>
</template>