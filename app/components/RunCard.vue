<template>
    <div class="rounded-xl bg-slate-800 p-5 shadow">
        <p class="text-sm capitalize text-slate-400">{{ readableDate }}</p>
        <p class="my-2 text-3xl font-bold">{{ run.distanceKm }} km</p>
        <p class="text-sm text-slate-300">
        {{ run.time }} min · {{ pace }} /km · {{ '★'.repeat(run.feeling) }}
        </p>
        <p v-if="run.comment" class="mt-2 text-sm italic text-slate-400">{{ run.comment }}</p>
    </div>
</template>

<script setup lang="ts">
import type { Run } from '#shared/types/run'

const props = defineProps<{ run: Run }>()

const pace = computed(() =>{
    const minPerKm = props.run.time / props.run.distanceKm
    const minutes = Math.floor(minPerKm)
    const seconds = Math.round((minPerKm - minutes) * 60)
    return `${minutes}:${String(seconds).padStart(2, '0')}`
})

const readableDate = computed(() =>
  new Date(props.run.date).toLocaleDateString('fr-FR', {
    weekday: 'long', day: 'numeric', month: 'long',
  })
)

</script>

<style scoped>

</style>