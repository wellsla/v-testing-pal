<script setup lang="ts">
import { VSelect } from "vuetify/components/VSelect"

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
    <v-select
        class="base-select"
        :model-value="modelValue"
        :items="options"
        item-title="label"
        item-value="value"
        :label="ariaLabel"
        density="compact"
        hide-details
        @update:model-value="(value) => $emit('update:modelValue', String(value))"
    />
</template>

<style scoped>
/* Mantém o nome acessível via aria-labelledby sem repetir um label visual em cada linha. */
.base-select :deep(.v-field-label) {
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}
</style>
