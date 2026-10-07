<script setup lang="ts">
import { VBtn } from "vuetify/components/VBtn"

defineProps<{
    label: string
    disabled?: boolean
}>()

defineEmits<{
    click: [event: MouseEvent]
}>()
</script>

<template>
    <v-btn
        class="base-button"
        color="primary"
        :disabled="disabled"
        @click="$emit('click', $event)"
    >
        <slot>{{ label }}</slot>
    </v-btn>
</template>
