<script setup lang="ts">
import { VCard, VCardActions, VCardSubtitle, VCardText, VCardTitle } from "vuetify/components/VCard"
</script>

<template>
    <v-card
        class="base-card"
        variant="outlined"
    >
        <v-card-title
            v-if="$slots.title"
        >
            <slot name="title" />
        </v-card-title>
        <v-card-subtitle
            v-if="$slots.subtitle"
        >
            <slot name="subtitle" />
        </v-card-subtitle>
        <v-card-text
            v-if="$slots.content"
        >
            <slot name="content" />
        </v-card-text>
        <v-card-actions
            v-if="$slots.footer"
        >
            <slot name="footer" />
        </v-card-actions>
    </v-card>
</template>
