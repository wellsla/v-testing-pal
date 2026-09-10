<script setup lang="ts">
import PrimeProgressBar from "primevue/progressbar"

defineProps<{
    value: number
}>()
</script>

<template>
    <prime-progress-bar
        class="base-progress-bar"
        :value="value"
    />
</template>
