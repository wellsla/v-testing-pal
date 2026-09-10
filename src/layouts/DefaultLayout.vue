<script setup lang="ts">
import { RouterView } from "vue-router"

import AppSidebar from "@/layouts/components/AppSidebar.vue"
</script>

<template>
    <div class="default-layout">
        <app-sidebar />

        <main class="default-layout__content">
            <div class="default-layout__container">
                <router-view />
            </div>
        </main>
    </div>
</template>

<style scoped>
.default-layout {
    display: flex;
    min-height: 100vh;
}

.default-layout__content {
    flex: 1;
    min-width: 0;
}

/*
 * A largura máxima existe para a linha de texto não passar de ~90 caracteres em
 * monitores largos. O container é do layout, não das páginas: assim toda tela
 * nasce com a mesma medida e o mesmo respiro.
 */
.default-layout__container {
    max-width: var(--app-content-max-width);
    padding: var(--app-gutter);
}

@media (max-width: 60rem) {
    .default-layout {
        flex-direction: column;
    }

    .default-layout__container {
        padding: var(--app-gutter-sm);
    }
}
</style>
