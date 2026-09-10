<script setup lang="ts">
import { computed } from "vue"
import { RouterLink, useRoute } from "vue-router"

import { groupLabs } from "@/shared/helpers/labGroupHelper.ts"
import { LABS } from "@/shared/variables/LabsVariables.ts"

const route = useRoute()

const sections = computed(() => groupLabs(LABS))

function isExactPage(path: string): "page" | undefined {
    return route.path === path ? "page" : undefined
}

// O lab segue marcado enquanto o usuário navega nos casos de uso dele. O
// <router-link> nativo não faz isso: só marca correspondência exata.
function isLabPage(slug: string): "page" | undefined {
    const base = `/labs/${slug}`

    return route.path === base || route.path.startsWith(`${base}/`) ? "page" : undefined
}
</script>

<template>
    <aside class="app-sidebar d-flex flex-column flex-shrink-0 gap-xl">
        <p class="app-sidebar__brand fw-semibold border-b p-x-md p-b-lg">
            v-testing-pal
        </p>

        <nav class="app-sidebar__nav d-flex flex-column">
            <router-link
                to="/"
                class="app-sidebar__link fs-md"
                data-testid="nav-home"
                :aria-current="isExactPage('/')"
            >
                Home
            </router-link>
            <router-link
                to="/catalog"
                class="app-sidebar__link fs-md"
                data-testid="nav-catalog"
                :aria-current="isExactPage('/catalog')"
            >
                Catálogo
            </router-link>
        </nav>

        <div
            v-for="section in sections"
            :key="section.group"
            class="app-sidebar__group d-flex flex-column"
        >
            <p class="app-sidebar__group-label text-eyebrow p-x-md m-b-xs">
                {{ section.label }}
            </p>

            <router-link
                v-for="lab in section.labs"
                :key="lab.slug"
                :to="`/labs/${lab.slug}`"
                class="app-sidebar__link app-sidebar__link--lab fs-md"
                :data-testid="`nav-lab-${lab.slug}`"
                :aria-current="isLabPage(lab.slug)"
            >
                {{ lab.title }}
            </router-link>
        </div>
    </aside>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.app-sidebar {
    width: var(--app-sidebar-width);
    padding: @size-xl @size-lg;
    background: var(--p-content-background);
    border-right: 1px solid var(--p-content-border-color);

    /*
     * Fixa a navegação enquanto a tela rola: o catálogo cresce, a sidebar não.
     * O par align-self + height é o que faz o sticky valer num flex container e
     * ainda assim pintar o fundo até o rodapé.
     */
    position: sticky;
    top: 0;
    align-self: flex-start;
    height: 100vh;
    overflow-y: auto;

    &__brand {
        font-size: @font-size-lg;
        letter-spacing: -0.01em;
    }

    // Respiro de 2px entre itens: menor que o menor degrau da escala de espaçamento.
    &__nav,
    &__group {
        gap: 2px;
    }

    &__link {
        padding: @size-xs @size-md;
        border-radius: var(--p-navigation-item-border-radius);
        transition:
            background-color 0.15s ease,
            color 0.15s ease;

        &:hover {
            background: var(--p-content-hover-background);
            color: var(--p-text-hover-color);
        }

        &[aria-current="page"] {
            font-weight: @font-weight-semibold;
            color: var(--p-primary-color);

            // Derivado da primária em vez de --p-primary-50: aquele tom é sempre
            // claro e no tema escuro deixaria texto verde sobre fundo verde-claro.
            background: color-mix(in srgb, var(--p-primary-color) 14%, transparent);
        }

        /*
         * A barra à esquerda marca o item ativo sem depender só da cor — o verde
         * do tema sozinho tem contraste baixo para quem enxerga pouca saturação.
         */
        &--lab {
            margin-left: @size-md;
            padding-left: @size-md;
            border-left: 2px solid var(--p-content-border-color);
            border-radius: 0 var(--p-navigation-item-border-radius) var(--p-navigation-item-border-radius) 0;

            &[aria-current="page"] {
                border-left-color: var(--p-primary-color);
            }
        }
    }
}

@media (max-width: @breakpoint-md) {
    .app-sidebar {
        width: 100%;
        height: auto;
        position: static;
        border-right: none;
        border-bottom: 1px solid var(--p-content-border-color);
    }
}
</style>
