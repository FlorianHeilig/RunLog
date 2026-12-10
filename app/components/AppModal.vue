<template>
    <dialog
        ref="dialog"
        class="m-auto w-full max-w-md rounded-xl bg-surface p-6 text-foreground shadow-xl backdrop:bg-ink-950/50"
        @close="open = false">
        <slot />
    </dialog>
</template>

<script setup lang="ts">
    const open = defineModel<boolean>({ required: true })
    const dialog = ref<HTMLDialogElement | null>(null)

    watch(open, (isOpen) => {
    if (isOpen) dialog.value?.showModal()
    else dialog.value?.close()
    })
</script>

<style scoped>

</style>