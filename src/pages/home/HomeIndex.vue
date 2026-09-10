<script setup lang="ts">
import { computed } from "vue"
import { RouterLink } from "vue-router"

import PipeProgressBar from "@/components/PipeProgressBar/PipeProgressBar.vue"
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
    <section class="home-index">
        <header class="home-index__header">
            <h1 class="home-index__title">
                v-testing-pal
            </h1>
            <p class="home-index__subtitle">
                Laboratório de testes de frontend.
            </p>
        </header>

        <div class="home-index__progress">
            <div class="home-index__progress-head">
                <p
                    class="home-index__progress-summary"
                    pipe-test-id="progress-summary"
                >
                    Progresso: {{ done }}/{{ LABS.length }} labs concluídos
                </p>
                <span class="home-index__progress-percent">{{ Math.round(percent) }}%</span>
            </div>

            <pipe-progress-bar :value="percent" />
        </div>

        <ul class="home-index__labs">
            <li
                v-for="lab in LABS"
                :key="lab.slug"
                class="home-index__lab"
            >
                <router-link
                    class="home-index__lab-link"
                    :to="`/labs/${lab.slug}`"
                >
                    <span class="home-index__lab-title">{{ lab.title }}</span>
                    <span class="home-index__lab-doc">{{ lab.docSection }}</span>
                </router-link>

                <lab-status-select :slug="lab.slug" />
            </li>
        </ul>

        <div class="home-index__guide">
            <h2 class="home-index__guide-title">
                Como adicionar um lab
            </h2>
            <ol class="home-index__guide-steps">
                <li>Adicione uma entrada em <code>shared/variables/LabsVariables.ts</code></li>
                <li>Declare as duas rotas em <code>router/routes/Labs.ts</code></li>
                <li>Crie <code>pages/labs/&lt;lab&gt;/</code> com <code>LabPractice.vue</code> e <code>LabCases.vue</code></li>
                <li>Escreva o <code>.spec.ts</code> ao lado, usando o lab mount-props como gabarito</li>
            </ol>
        </div>
    </section>
</template>

<style scoped>
.home-index {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.home-index__title {
    font-size: 1.625rem;
    font-weight: 650;
    letter-spacing: -0.02em;
}

.home-index__subtitle {
    margin-top: 0.125rem;
    color: var(--p-text-muted-color);
}

.home-index__progress {
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    padding: 1.125rem 1.25rem;
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-border-radius-lg);
}

.home-index__progress-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
}

.home-index__progress-summary {
    font-size: 0.875rem;
    color: var(--p-text-muted-color);
}

.home-index__progress-percent {
    font-size: 1.125rem;
    font-weight: 650;
    font-variant-numeric: tabular-nums;
    color: var(--p-primary-color);
}

.home-index__labs {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    padding: 0;
    list-style: none;
}

.home-index__lab {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.875rem 1.25rem;
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-border-radius-lg);
    transition: border-color 0.15s ease;
}

.home-index__lab:hover {
    border-color: var(--p-primary-color);
}

/* O link cobre o bloco de texto inteiro: alvo de clique maior que a linha do título. */
.home-index__lab-link {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    min-width: 0;
}

.home-index__lab-title {
    font-weight: 550;
}

.home-index__lab-doc {
    font-size: 0.8125rem;
    color: var(--p-text-muted-color);
}

.home-index__guide {
    padding: 1.125rem 1.25rem;
    background: var(--p-surface-100);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-border-radius-lg);
}

.home-index__guide-title {
    margin-bottom: 0.625rem;
    font-size: 0.9375rem;
    font-weight: 600;
}

.home-index__guide-steps {
    display: flex;
    flex-direction: column;
    gap: 0.3125rem;
    padding-left: 1.25rem;
    font-size: 0.875rem;
    color: var(--p-text-muted-color);
}

@media (max-width: 40rem) {
    .home-index__lab {
        flex-direction: column;
        align-items: stretch;
    }
}
</style>
