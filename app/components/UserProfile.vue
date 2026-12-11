<template>
    <div v-if="user" class="min-w-80 rounded-xl border border-border bg-red p-5 shadow-sm transition">
        <h2 class="text-">{{ user.first }} {{ user?.last }}</h2>
    </div>
</template>

<script setup lang='ts'>
import type { UserProfile } from "#shared/types/user"

const { data: user } = await useFetch<UserProfile>(`/api/me`)

</script>

<style scoped>

</style>            