<script setup lang="ts">
import { computed } from "vue"
import { VChip } from "vuetify/components/VChip"

const props = defineProps<{
    value: string
    severity?: "success" | "info" | "warn" | "danger" | "secondary"
}>()

const color = computed(() => {
    if (props.severity === "warn") return "warning"
    if (props.severity === "danger") return "error"

    return props.severity
})
</script>

<template>
    <v-chip
        class="base-tag"
        :color="color"
        label
        size="small"
    >
        {{ value }}
    </v-chip>
</template>
