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
    gap: 1rem;
    flex-shrink: 0;
    width: 15rem;
    padding: 1rem;
    border-right: 1px solid var(--p-content-border-color);
}

.app-sidebar__brand {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 600;
}

.app-sidebar__nav,
.app-sidebar__group {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.app-sidebar__group-label {
    margin: 0;
    font-size: 0.75rem;
    text-transform: uppercase;
    color: var(--p-text-muted-color);
}

.app-sidebar__link[aria-current="page"] {
    font-weight: 600;
    color: var(--p-primary-color);
}

.app-sidebar__link--lab {
    padding-left: 0.5rem;
    font-size: 0.875rem;
}
</style>
