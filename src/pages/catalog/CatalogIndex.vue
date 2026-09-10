<script setup lang="ts">
import { computed } from "vue"
import { RouterLink } from "vue-router"

import PipeCard from "@/components/PipeCard/PipeCard.vue"
import PipeTag from "@/components/PipeTag/PipeTag.vue"
import { groupLabs } from "@/shared/helpers/labGroupHelper.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

const sections = computed(() => groupLabs(LABS))
</script>

<template>
    <section class="catalog-index">
        <header class="catalog-index__header">
            <h1 class="catalog-index__title">
                Catálogo de testes
            </h1>
            <p class="catalog-index__subtitle">
                Cada card abre um laboratório de prática.
            </p>
        </header>

        <div
            v-for="section in sections"
            :key="section.group"
            class="catalog-index__section"
        >
            <div class="catalog-index__section-head">
                <h2 class="catalog-index__section-title">
                    {{ section.label }}
                </h2>
                <span class="catalog-index__section-count">{{ section.labs.length }}</span>
            </div>

            <div class="catalog-index__grid">
                <router-link
                    v-for="lab in section.labs"
                    :key="lab.slug"
                    class="catalog-index__card-link"
                    :to="`/labs/${lab.slug}`"
                >
                    <pipe-card>
                        <template #title>
                            {{ lab.title }}
                        </template>
                        <template #subtitle>
                            <pipe-tag
                                :value="section.label"
                                severity="secondary"
                            />
                        </template>
                        <template #content>
                            {{ lab.summary }}
                        </template>
                        <template #footer>
                            <span class="catalog-index__card-doc">{{ lab.docSection }}</span>
                        </template>
                    </pipe-card>
                </router-link>
            </div>
        </div>
    </section>
</template>

<style scoped>
.catalog-index {
    display: flex;
    flex-direction: column;
    gap: 2rem;
}

.catalog-index__title {
    font-size: 1.625rem;
    font-weight: 650;
    letter-spacing: -0.02em;
}

.catalog-index__subtitle {
    margin-top: 0.125rem;
    color: var(--p-text-muted-color);
}

.catalog-index__section {
    display: flex;
    flex-direction: column;
    gap: 0.875rem;
}

.catalog-index__section-head {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding-bottom: 0.5rem;
    border-bottom: 1px solid var(--p-content-border-color);
}

.catalog-index__section-title {
    font-size: 1rem;
    font-weight: 600;
}

/* Contagem de labs do tema, fora do <h2> para não entrar no título acessível. */
.catalog-index__section-count {
    min-width: 1.375rem;
    padding: 0 0.375rem;
    font-size: 0.75rem;
    font-weight: 600;
    line-height: 1.375rem;
    text-align: center;
    color: var(--p-text-muted-color);
    background: var(--p-surface-100);
    border-radius: var(--p-border-radius-xl);
}

.catalog-index__grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
}

.catalog-index__card-link {
    display: block;
    height: 100%;
    border-radius: var(--p-border-radius-lg);
    transition:
        transform 0.15s ease,
        box-shadow 0.15s ease;
}

.catalog-index__card-link:hover {
    transform: translateY(-2px);
    box-shadow: var(--p-overlay-popover-shadow);
}

/* O Card do PrimeVue é o filho direto do link; a borda vem do tema, a altura daqui. */
.catalog-index__card-link :deep(.p-card) {
    height: 100%;
    border: 1px solid var(--p-content-border-color);
    box-shadow: none;
}

.catalog-index__card-link:hover :deep(.p-card-title) {
    color: var(--p-primary-color);
}

.catalog-index__card-doc {
    font-size: 0.8125rem;
    color: var(--p-text-muted-color);
}
</style>
