<script setup lang="ts">
import ProgressBar from 'primevue/progressbar'

defineProps<{
  value: number
}>()
</script>

<template>
  <ProgressBar :value="value" />
</template>
