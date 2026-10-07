<script setup lang="ts">
import { VProgressLinear } from "vuetify/components/VProgressLinear"

defineProps<{
    value: number
}>()
</script>

<template>
    <v-progress-linear
        class="base-progress-bar"
        color="primary"
        :model-value="value"
        height="20"
        rounded
    >
        <template #default="{ value: currentValue }">
            <strong>{{ Math.round(currentValue) }}%</strong>
        </template>
    </v-progress-linear>
</template>
