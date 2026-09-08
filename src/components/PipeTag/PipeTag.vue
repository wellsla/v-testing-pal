<script setup lang="ts">
import PrimeTag from "primevue/tag"

defineProps<{
    value: string
    severity?: "success" | "info" | "warn" | "danger" | "secondary"
}>()
</script>

<template>
    <prime-tag
        class="pipe-tag"
        :value="value"
        :severity="severity"
    />
</template>
