<script setup lang="ts">
import PrimeSelect from "primevue/select"

import type { SelectOptionInterface } from "@/shared/interfaces/form.ts"

defineProps<{
    modelValue: string
    options: SelectOptionInterface[]
    ariaLabel?: string
}>()

defineEmits<{
    "update:modelValue": [value: string]
}>()
</script>

<template>
    <prime-select
        class="pipe-select"
        :model-value="modelValue"
        :options="options"
        option-label="label"
        option-value="value"
        :aria-label="ariaLabel"
        @update:model-value="$emit('update:modelValue', $event)"
    />
</template>
