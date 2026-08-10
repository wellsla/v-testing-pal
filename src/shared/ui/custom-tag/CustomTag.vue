<script setup lang="ts">
import Tag from 'primevue/tag'

defineProps<{
  value: string
  severity?: 'success' | 'info' | 'warn' | 'danger' | 'secondary'
}>()
</script>

<template>
  <Tag :value="value" :severity="severity" />
</template>
