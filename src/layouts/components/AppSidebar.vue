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
    <aside class="app-sidebar">
        <p class="app-sidebar__brand">
            v-testing-pal
        </p>

        <nav class="app-sidebar__nav">
            <router-link
                to="/"
                class="app-sidebar__link"
                pipe-test-id="nav-home"
                :aria-current="isExactPage('/')"
            >
                Home
            </router-link>
            <router-link
                to="/catalog"
                class="app-sidebar__link"
                pipe-test-id="nav-catalog"
                :aria-current="isExactPage('/catalog')"
            >
                Catálogo
            </router-link>
        </nav>

        <div
            v-for="section in sections"
            :key="section.group"
            class="app-sidebar__group"
        >
            <p class="app-sidebar__group-label">
                {{ section.label }}
            </p>

            <router-link
                v-for="lab in section.labs"
                :key="lab.slug"
                :to="`/labs/${lab.slug}`"
                class="app-sidebar__link app-sidebar__link--lab"
                :pipe-test-id="`nav-lab-${lab.slug}`"
                :aria-current="isLabPage(lab.slug)"
            >
                {{ lab.title }}
            </router-link>
        </div>
    </aside>
</template>

<style scoped>
.app-sidebar {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    flex-shrink: 0;
    width: var(--app-sidebar-width);
    padding: 1.5rem 1rem;
    background: var(--p-content-background);
    border-right: 1px solid var(--p-content-border-color);
    /*
     * Fixa a navegação enquanto a tela rola: o catálogo cresce, a sidebar não.
     * O par align-self + min-height é o que faz o sticky valer num flex container
     * e ainda assim pintar o fundo até o rodapé.
     */
    position: sticky;
    top: 0;
    align-self: flex-start;
    height: 100vh;
    overflow-y: auto;
}

.app-sidebar__brand {
    padding: 0 0.75rem 1rem;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: -0.01em;
    border-bottom: 1px solid var(--p-content-border-color);
}

.app-sidebar__nav,
.app-sidebar__group {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
}

.app-sidebar__group-label {
    padding: 0 0.75rem;
    margin-bottom: 0.375rem;
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--p-text-muted-color);
}

.app-sidebar__link {
    padding: 0.4375rem 0.75rem;
    font-size: 0.875rem;
    border-radius: var(--p-navigation-item-border-radius);
    transition:
        background-color 0.15s ease,
        color 0.15s ease;
}

.app-sidebar__link:hover {
    background: var(--p-content-hover-background);
    color: var(--p-text-hover-color);
}

.app-sidebar__link[aria-current="page"] {
    font-weight: 600;
    color: var(--p-primary-color);
    background: var(--p-primary-50);
}

/*
 * A barra à esquerda marca o item ativo sem depender só da cor — o verde do
 * tema sozinho tem contraste baixo para quem enxerga pouca saturação.
 */
.app-sidebar__link--lab {
    position: relative;
    margin-left: 0.75rem;
    padding-left: 0.75rem;
    border-left: 2px solid var(--p-content-border-color);
    border-radius: 0 var(--p-navigation-item-border-radius) var(--p-navigation-item-border-radius) 0;
}

.app-sidebar__link--lab[aria-current="page"] {
    border-left-color: var(--p-primary-color);
}

@media (max-width: 60rem) {
    .app-sidebar {
        width: 100%;
        height: auto;
        position: static;
        border-right: none;
        border-bottom: 1px solid var(--p-content-border-color);
    }
}
</style>
