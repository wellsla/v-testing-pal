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
                class="lab-shell__switch lab-shell__switch--forward"
                :to="`/labs/${lab.slug}/cases`"
            >
                Casos de uso
            </router-link>
            <router-link
                v-else
                class="lab-shell__switch lab-shell__switch--back"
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
}

.lab-shell__breadcrumb {
    font-size: 0.8125rem;
    color: var(--p-text-muted-color);
}

.lab-shell__breadcrumb a:hover {
    color: var(--p-primary-color);
}

.lab-shell__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.5rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid var(--p-content-border-color);
}

.lab-shell__title {
    font-size: 1.625rem;
    font-weight: 650;
    letter-spacing: -0.02em;
}

.lab-shell__summary {
    margin-top: 0.25rem;
    color: var(--p-text-muted-color);
}

/* Origem do conteúdo na documentação: informação de apoio, peso visual menor. */
.lab-shell__doc-section {
    margin-top: 0.5rem;
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--p-text-muted-color);
}

.lab-shell__switch {
    flex-shrink: 0;
    padding: 0.4375rem 0.875rem;
    font-size: 0.875rem;
    font-weight: 550;
    white-space: nowrap;
    color: var(--p-primary-color);
    background: var(--p-primary-50);
    border-radius: var(--p-border-radius-md);
    transition: background-color 0.15s ease;
}

.lab-shell__switch:hover {
    background: var(--p-primary-100);
}

/*
 * As setas são decoração: moram no CSS para não entrar em wrapper.text() nem no
 * nome acessível do link.
 */
.lab-shell__switch--forward::after {
    content: " \2192";
}

.lab-shell__switch--back::before {
    content: "\2190 ";
}

.lab-shell__not-found {
    padding: 2rem;
    color: var(--p-text-muted-color);
}

@media (max-width: 40rem) {
    .lab-shell__header {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>
