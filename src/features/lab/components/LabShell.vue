<script setup lang="ts">
import { computed } from "vue"
import { RouterLink } from "vue-router"

import { LABS } from "@/shared/variables/LabsVariables.ts"

const props = defineProps<{
    slug: string
    variant: "practice" | "cases"
}>()

const lab = computed(() => LABS.find((item) => item.slug === props.slug))
</script>

<template>
    <section
        v-if="lab"
        class="lab-shell"
    >
        <nav class="lab-shell__breadcrumb">
            <router-link to="/catalog">
                Catálogo
            </router-link>
            <span> / {{ lab.title }}</span>
            <span v-if="variant === 'cases'"> / Casos de uso</span>
        </nav>

        <header class="lab-shell__header">
            <div>
                <h1 class="lab-shell__title">
                    {{ lab.title }}
                </h1>
                <p class="lab-shell__summary">
                    {{ lab.summary }}
                </p>
                <p class="lab-shell__doc-section">
                    {{ lab.docSection }}
                </p>
            </div>

            <router-link
                v-if="variant === 'practice'"
                class="lab-shell__switch"
                :to="`/labs/${lab.slug}/cases`"
            >
                Casos de uso
            </router-link>
            <router-link
                v-else
                class="lab-shell__switch"
                :to="`/labs/${lab.slug}`"
            >
                Voltar à prática
            </router-link>
        </header>

        <slot />
    </section>

    <p
        v-else
        class="lab-shell__not-found"
    >
        Não foi possível encontrar o lab {{ slug }}
    </p>
</template>

<style scoped>
.lab-shell {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    padding: 2rem;
}

.lab-shell__breadcrumb,
.lab-shell__doc-section {
    font-size: 0.875rem;
    color: var(--p-text-muted-color);
}

.lab-shell__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
}

.lab-shell__title {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
}

.lab-shell__summary {
    margin: 0.25rem 0 0;
    color: var(--p-text-muted-color);
}

.lab-shell__doc-section {
    margin: 0.25rem 0 0;
}

.lab-shell__switch {
    white-space: nowrap;
    color: var(--p-primary-color);
}

.lab-shell__not-found {
    padding: 2rem;
}
</style>
