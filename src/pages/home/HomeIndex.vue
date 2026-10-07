<script setup lang="ts">
import { computed } from "vue"
import { RouterLink } from "vue-router"

import BaseProgressBar from "@/components/BaseProgressBar/BaseProgressBar.vue"
import LabStatusSelect from "@/features/lab/components/LabStatusSelect.vue"
import { useLabProgressStore } from "@/store/pinia/modules/labProgress.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

const PERCENT_MULTIPLIER = 100

const labProgressStore = useLabProgressStore()

const slugs = computed(() => LABS.map((lab) => lab.slug))
const done = computed(() => labProgressStore.doneCount(slugs.value))
const percent = computed(() => (LABS.length === 0 ? 0 : (done.value / LABS.length) * PERCENT_MULTIPLIER))
</script>

<template>
    <section class="home-index d-flex flex-column gap-xl">
        <header class="home-index__header">
            <h1 class="home-index__title fs-xl fw-bold text-tight">
                v-testing-pal
            </h1>
            <p class="home-index__subtitle text-muted">
                Laboratório de testes de frontend.
            </p>
        </header>

        <div class="home-index__progress surface-card d-flex flex-column gap-sm p-lg">
            <div class="home-index__progress-head d-flex align-items-baseline justify-content-between gap-lg">
                <p
                    class="home-index__progress-summary fs-md text-muted"
                    data-testid="progress-summary"
                >
                    Progresso: {{ done }}/{{ LABS.length }} labs concluídos
                </p>
                <span class="home-index__progress-percent fs-lg fw-bold text-primary text-tabular">
                    {{ Math.round(percent) }}%
                </span>
            </div>

            <base-progress-bar :value="percent" />
        </div>

        <ul class="home-index__labs list-unstyled d-flex flex-column gap-sm">
            <li
                v-for="lab in LABS"
                :key="lab.slug"
                class="home-index__lab surface-card d-flex align-items-center justify-content-between gap-lg p-lg"
            >
                <router-link
                    class="home-index__lab-link d-flex flex-column min-w-0"
                    :to="`/labs/${lab.slug}`"
                >
                    <span class="home-index__lab-title fw-medium">{{ lab.title }}</span>
                    <span class="home-index__lab-doc fs-sm text-muted">{{ lab.docSection }}</span>
                </router-link>

                <lab-status-select :slug="lab.slug" />
            </li>
        </ul>

        <div class="home-index__guide surface-subtle p-lg">
            <h2 class="home-index__guide-title fs-lg fw-semibold m-b-sm">
                Como adicionar um lab
            </h2>
            <ol class="home-index__guide-steps d-flex flex-column gap-xs fs-md text-muted">
                <li>Adicione uma entrada em <code>shared/variables/LabsVariables.ts</code></li>
                <li>Declare as duas rotas em <code>router/routes/Labs.ts</code></li>
                <li>Crie <code>pages/labs/&lt;lab&gt;/</code> com <code>LabPractice.vue</code> e <code>LabCases.vue</code></li>
                <li>Escreva o <code>.spec.ts</code> ao lado, usando o lab mount-props como gabarito</li>
            </ol>
        </div>
    </section>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.home-index {
    &__lab {
        transition: border-color 0.15s ease;

        &:hover {
            border-color: var(--app-color-primary);
        }
    }

    // O link cobre o bloco de texto inteiro: alvo de clique maior que a linha do título.
    &__lab-link {
        gap: 2px;
    }

    &__guide-steps {
        padding-left: @size-xl;
    }
}

@media (max-width: @breakpoint-sm) {
    .home-index__lab {
        flex-direction: column;
        align-items: stretch;
    }
}
</style>
