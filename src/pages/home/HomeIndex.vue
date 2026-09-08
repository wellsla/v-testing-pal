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
        <header>
            <h1 class="home-index__title">
                v-testing-pal
            </h1>
            <p class="home-index__subtitle">
                Laboratório de testes de frontend.
            </p>
        </header>

        <div class="home-index__progress">
            <p
                class="home-index__progress-summary"
                pipe-test-id="progress-summary"
            >
                Progresso: {{ done }}/{{ LABS.length }} labs concluídos
            </p>
            <pipe-progress-bar :value="percent" />
        </div>

        <ul class="home-index__labs">
            <li
                v-for="lab in LABS"
                :key="lab.slug"
                class="home-index__lab"
            >
                <div>
                    <router-link
                        class="home-index__lab-link"
                        :to="`/labs/${lab.slug}`"
                    >
                        {{ lab.title }}
                    </router-link>
                    <p class="home-index__lab-doc">
                        {{ lab.docSection }}
                    </p>
                </div>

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
                <li>
                    Crie <code>pages/labs/&lt;lab&gt;/</code> com <code>LabPractice.vue</code> e
                    <code>LabCases.vue</code>
                </li>
                <li>Escreva o <code>.spec.ts</code> ao lado, usando o lab mount-props como gabarito</li>
            </ol>
        </div>
    </section>
</template>

<style scoped>
.home-index {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 2rem;
}

.home-index__title {
    margin: 0;
    font-size: 1.5rem;
    font-weight: 600;
}

.home-index__subtitle,
.home-index__lab-doc {
    margin: 0;
    color: var(--p-text-muted-color);
}

.home-index__progress {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.home-index__progress-summary {
    margin: 0;
    font-size: 0.875rem;
}

.home-index__labs {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin: 0;
    padding: 0;
    list-style: none;
}

.home-index__lab {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
}

.home-index__lab-link {
    font-weight: 500;
}

.home-index__lab-doc {
    font-size: 0.875rem;
}

.home-index__guide {
    padding: 1rem;
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-border-radius-md, 6px);
}

.home-index__guide-title {
    margin: 0 0 0.5rem;
    font-size: 1rem;
    font-weight: 500;
}

.home-index__guide-steps {
    margin: 0;
    padding-left: 1.25rem;
    font-size: 0.875rem;
}
</style>
