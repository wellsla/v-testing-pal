<script setup lang="ts">
import PrimeButton from "primevue/button"

defineProps<{
    label: string
    disabled?: boolean
}>()

defineEmits<{
    click: [event: MouseEvent]
}>()
</script>

<template>
    <prime-button
        class="pipe-button"
        :label="label"
        :disabled="disabled"
        @click="$emit('click', $event)"
    >
        <slot v-if="$slots.default" />
    </prime-button>
</template>
