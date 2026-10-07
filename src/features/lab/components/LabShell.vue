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
        class="lab-shell d-flex flex-column gap-xl"
    >
        <nav class="lab-shell__breadcrumb fs-sm text-muted">
            <router-link to="/catalog">
                Catálogo
            </router-link>
            <span> / {{ lab.title }}</span>
            <span v-if="variant === 'cases'"> / Casos de uso</span>
        </nav>

        <header class="lab-shell__header d-flex align-items-start justify-content-between gap-xl border-b p-b-lg">
            <div>
                <h1 class="lab-shell__title fs-xl fw-bold text-tight">
                    {{ lab.title }}
                </h1>
                <p class="lab-shell__summary text-muted m-t-xs">
                    {{ lab.summary }}
                </p>
                <p class="lab-shell__doc-section text-eyebrow m-t-sm">
                    {{ lab.docSection }}
                </p>
            </div>

            <router-link
                v-if="variant === 'practice'"
                class="lab-shell__switch lab-shell__switch--forward flex-shrink-0 fs-md fw-medium text-nowrap rounded-md"
                :to="`/labs/${lab.slug}/cases`"
            >
                Casos de uso
            </router-link>
            <router-link
                v-else
                class="lab-shell__switch lab-shell__switch--back flex-shrink-0 fs-md fw-medium text-nowrap rounded-md"
                :to="`/labs/${lab.slug}`"
            >
                Voltar à prática
            </router-link>
        </header>

        <slot />
    </section>

    <p
        v-else
        class="lab-shell__not-found text-muted p-xxl"
    >
        Não foi possível encontrar o lab {{ slug }}
    </p>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.lab-shell {
    &__breadcrumb a:hover {
        color: var(--app-color-primary);
    }

    &__switch {
        padding: @size-xs @size-md;
        color: var(--app-color-primary);
        background: color-mix(in srgb, var(--app-color-primary) 14%, transparent);
        transition: background-color 0.15s ease;

        &:hover {
            background: color-mix(in srgb, var(--app-color-primary) 22%, transparent);
        }

        /*
         * As setas são decoração: moram no CSS para não entrar em wrapper.text()
         * nem no nome acessível do link.
         */
        &--forward::after {
            content: " \2192";
        }

        &--back::before {
            content: "\2190 ";
        }
    }
}

@media (max-width: @breakpoint-sm) {
    .lab-shell__header {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>
