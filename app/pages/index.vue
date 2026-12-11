<script setup lang="ts">
import type { Run } from "#shared/types/run";

const { data: runs, refresh } = await useFetch<Run[]>("/api/runs", { default: () => [] })
const showForm = ref(false)

async function onSaved() {
  showForm.value = false
  await refresh()
}
</script>

<template>
  <div class="flex flex-col p-8 gap-4">
    <button 
    @click="showForm = true" 
    class="bg-primary text-paper-50 font-semibold p-5 rounded-full w-xs hover:bg-primary-hover cursor-pointer"
    >
      Ajouter une nouvelle sortie
    </button>
    <AppModal v-model="showForm">
      <h2 class="mb-4 text-xl font-bold">Nouvelle sortie</h2>
      <RunForm @saved="onSaved" @cancel="showForm = false"/>
    </AppModal>
    <RunList :runs="runs"/>
    <UserProfile/>
  </div>
</template>
