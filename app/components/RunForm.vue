<template>
    <form class="flex flex-col gap-3" @submit.prevent="submit">
      <label for="run-date" class="text-sm text-muted">Date</label>
      <input id="run-date" v-model="form.date" type="date" required class="rounded-lg border border-border p-2" />
  
      <label for="run-category" class="text-sm text-muted">Catégorie</label>
      <select id="run-category" v-model="form.category" class="rounded-lg border border-border p-2 cursor-pointer">
        <option v-for="(label, value) in RUN_CATEGORIES" :key="value" :value="value">{{ label }}</option>
      </select>
  
      <label for="run-distance" class="text-sm text-muted">Distance (km)</label>
      <input id="run-distance" v-model.number="form.distanceKm" type="number" step="0.01" min="0" required class="rounded-lg border border-border p-2" />
  
      <span class="text-sm text-muted">Durée</span>
      <div class="flex items-center gap-2">
        <input v-model.number="form.hours" type="number" min="0" aria-label="Heures" class="w-20 rounded-lg border border-border p-2" /> h
        <input v-model.number="form.minutes" type="number" min="0" max="59" required aria-label="Minutes" class="w-20 rounded-lg border border-border p-2" /> min
      </div>
  
      <label for="run-feeling" class="text-sm text-muted">Ressenti : {{ form.feeling }}/5</label>
      <input id="run-feeling" v-model.number="form.feeling" type="range" min="1" max="5" />
  
      <label for="run-shoe" class="text-sm text-muted">Chaussures</label>
      <select id="run-shoe" v-model="form.shoeId" class="rounded-lg border border-border p-2 cursor-pointer">
        <option :value="null">Aucune</option>
        <option v-for="shoe in shoes" :key="shoe.id" :value="shoe.id">{{ shoe.brand }} {{ shoe.model }}</option>
      </select>
  
      <label for="run-comment" class="text-sm text-muted">Commentaire</label>
      <textarea id="run-comment" v-model="form.comment" rows="2" class="rounded-lg border border-border p-2" />
  
      <p v-if="error" class="text-sm text-danger">{{ error }}</p>
  
      <div class="mt-2 flex justify-end gap-2">
        <button type="button" class="rounded-lg px-4 py-2 text-muted cursor-pointer hover:text-ink-400" @click="emit('cancel')">Annuler</button>
        <button type="submit" :disabled="pending" class="rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary-hover disabled:opacity-50 cursor-pointer">
          {{ pending ? 'Enregistrement…' : 'Enregistrer' }}
        </button>
      </div>
    </form>
  </template>

<script setup lang='ts'>
    import type { Shoe } from '#shared/types/shoe'
    import { RUN_CATEGORIES, type RunCategory } from '#shared/utils/runCategories'

    const emit= defineEmits< {saved: []; cancel: [] }>()

    const { data: shoes } = useFetch<Shoe[]>('/api/shoes', { default: () => [] })

    const form = reactive({
        date: new Date().toISOString().slice(0, 10),
        distanceKm: null as number | null,
        hours: 0,
        minutes: null as number | null,
        feeling: 5,
        category: 'ROAD' as RunCategory,
        shoeId: null as number | null,
        comment: '',
    })

    const error = ref<string | null>(null)
    const pending = ref(false)

    async function submit() {
    error.value = null
    pending.value = true
    try {
        await $fetch('/api/runs', {
        method: 'POST',
        body: {
            date: form.date,
            distanceKm: form.distanceKm,
            time: form.hours * 60 + (form.minutes ?? 0),
            feeling: form.feeling,
            category: form.category,
            shoeId: form.shoeId,
            comment: form.comment.trim() || null,
        },
        })
        emit('saved')
    } catch {
        error.value = "La sortie n'a pas pu être enregistrée. Vérifie les champs."
    } finally {
        pending.value = false
    }
    }
</script>

<style scoped>

</style>        