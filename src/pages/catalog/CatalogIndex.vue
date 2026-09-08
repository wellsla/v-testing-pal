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
        <header>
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
            <h2 class="catalog-index__section-title">
                {{ section.label }}
            </h2>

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
    padding: 2rem;
}

.catalog-index__title {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
}

.catalog-index__subtitle,
.catalog-index__card-doc {
    margin: 0;
    color: var(--p-text-muted-color);
}

.catalog-index__section {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
}

.catalog-index__section-title {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 500;
}

.catalog-index__grid {
    display: grid;
    gap: 1rem;
    grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
}

.catalog-index__card-doc {
    font-size: 0.875rem;
}
</style>
