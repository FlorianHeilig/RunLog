<template>
  <div
    class="rounded-xl border border-border bg-surface p-5 shadow-sm transition"
  >
    <p class="text-sm capitalize text-muted">{{ readableDate }}</p>
    <p class="my-2 text-3xl font-bold text-foreground">
      {{ run.distanceKm }} km
    </p>
    <p class="text-sm text-muted">
      {{ run.time }} min ·
      <span class="font-semibold text-primary">{{ pace }} /km</span> · ressenti
      {{ run.feeling }}/10
    </p>
    <p v-if="run.comment" class="mt-2 text-sm italic text-muted">
      {{ run.comment }}
    </p>
  </div>
</template>

<script setup lang="ts">
import type { Run } from "#shared/types/run";

const props = defineProps<{ run: Run }>();

const pace = computed(() => {
  const minPerKm = props.run.time / props.run.distanceKm;
  const minutes = Math.floor(minPerKm);
  const seconds = Math.round((minPerKm - minutes) * 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
});

const readableDate = computed(() =>
  new Date(props.run.date).toLocaleDateString("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }),
);
</script>

<style scoped></style>
