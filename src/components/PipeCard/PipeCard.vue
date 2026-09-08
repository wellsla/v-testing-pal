<script setup lang="ts">
import PrimeCard from "primevue/card"
</script>

<template>
    <prime-card class="pipe-card">
        <template
            v-if="$slots.title"
            #title
        >
            <slot name="title" />
        </template>
        <template
            v-if="$slots.subtitle"
            #subtitle
        >
            <slot name="subtitle" />
        </template>
        <template
            v-if="$slots.content"
            #content
        >
            <slot name="content" />
        </template>
        <template
            v-if="$slots.footer"
            #footer
        >
            <slot name="footer" />
        </template>
    </prime-card>
</template>
