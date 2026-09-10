<script setup lang="ts">
import { computed } from "vue"
import { RouterLink } from "vue-router"

import BaseCard from "@/components/BaseCard/BaseCard.vue"
import BaseTag from "@/components/BaseTag/BaseTag.vue"
import { groupLabs } from "@/shared/helpers/labGroupHelper.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

const sections = computed(() => groupLabs(LABS))
</script>

<template>
    <section class="catalog-index d-flex flex-column gap-xxl">
        <header class="catalog-index__header">
            <h1 class="catalog-index__title fs-xl fw-bold text-tight">
                Catálogo de testes
            </h1>
            <p class="catalog-index__subtitle text-muted">
                Cada card abre um laboratório de prática.
            </p>
        </header>

        <div
            v-for="section in sections"
            :key="section.group"
            class="catalog-index__section d-flex flex-column gap-md"
        >
            <div class="catalog-index__section-head d-flex align-items-center gap-sm border-b p-b-sm">
                <h2 class="catalog-index__section-title fs-lg fw-semibold">
                    {{ section.label }}
                </h2>
                <span class="catalog-index__section-count fs-xs fw-semibold text-muted rounded-pill">
                    {{ section.labs.length }}
                </span>
            </div>

            <div class="catalog-index__grid d-grid gap-lg">
                <router-link
                    v-for="lab in section.labs"
                    :key="lab.slug"
                    class="catalog-index__card-link d-block h-100 rounded-lg"
                    :to="`/labs/${lab.slug}`"
                >
                    <base-card>
                        <template #title>
                            {{ lab.title }}
                        </template>
                        <template #subtitle>
                            <base-tag
                                :value="section.label"
                                severity="secondary"
                            />
                        </template>
                        <template #content>
                            {{ lab.summary }}
                        </template>
                        <template #footer>
                            <span class="catalog-index__card-doc fs-sm text-muted">{{ lab.docSection }}</span>
                        </template>
                    </base-card>
                </router-link>
            </div>
        </div>
    </section>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.catalog-index {
    // Contagem de labs do tema, fora do <h2> para não entrar no título acessível.
    &__section-count {
        min-width: 22px;
        padding: 0 @size-xs;
        line-height: 22px;
        text-align: center;
        background: var(--p-content-hover-background);
    }

    &__grid {
        grid-template-columns: repeat(auto-fill, minmax(17rem, 1fr));
    }

    &__card-link {
        transition:
            transform 0.15s ease,
            box-shadow 0.15s ease;

        &:hover {
            transform: translateY(-2px);
            box-shadow: var(--p-overlay-popover-shadow);
        }

        // O Card do PrimeVue é o filho direto do link; a borda vem do tema, a altura daqui.
        :deep(.p-card) {
            height: 100%;
            border: 1px solid var(--p-content-border-color);
            box-shadow: none;
        }

        &:hover :deep(.p-card-title) {
            color: var(--p-primary-color);
        }
    }
}
</style>
