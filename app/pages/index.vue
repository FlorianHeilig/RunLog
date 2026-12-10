<script setup lang="ts">
import type { Run } from "#shared/types/run";

const { data: runs } = await useFetch<Run[]>("/api/runs", {
  default: () => [],
});
</script>

<template>
  <div class="p-8">
    <p v-if="runs.length === 0" class="text-muted">
      Aucune sortie pour l'instant.
    </p>
    <div class="flex w-full max-w-3xl gap-4">
      <RunCard v-for="run in runs" :key="run.id" :run="run" />
    </div>
  </div>
</template>
