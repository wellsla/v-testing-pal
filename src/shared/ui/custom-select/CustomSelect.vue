<script setup lang="ts">
import Select from 'primevue/select'
import type { SelectOption } from './select.types'

defineProps<{
  modelValue: string
  options: SelectOption[]
  ariaLabel?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <Select
    :model-value="modelValue"
    :options="options"
    option-label="label"
    option-value="value"
    :aria-label="ariaLabel"
    @update:model-value="$emit('update:modelValue', $event)"
  />
</template>
