<script setup lang="ts">
import Button from 'primevue/button'

defineProps<{
  label: string
  disabled?: boolean
}>()

defineEmits<{
  click: [event: MouseEvent]
}>()
</script>

<template>
  <Button :label="label" :disabled="disabled" @click="$emit('click', $event)">
    <slot v-if="$slots.default" />
  </Button>
</template>
