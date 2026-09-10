<script setup lang="ts">
import { RouterView } from "vue-router"

import AppSidebar from "@/layouts/components/AppSidebar.vue"
</script>

<template>
    <div class="default-layout d-flex">
        <app-sidebar />

        <main class="default-layout__content flex-1 min-w-0">
            <div class="default-layout__container">
                <router-view />
            </div>
        </main>
    </div>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.default-layout {
    min-height: 100vh;
}

/*
 * A largura máxima existe para a linha de texto não passar de ~90 caracteres em
 * monitores largos. O container é do layout, não das páginas: assim toda tela
 * nasce com a mesma medida e o mesmo respiro. O padding fica aqui, e não numa
 * utilitária, porque muda com o breakpoint.
 */
.default-layout__container {
    max-width: var(--app-content-max-width);
    padding: @size-xxl;
}

@media (max-width: @breakpoint-md) {
    .default-layout {
        flex-direction: column;
    }

    .default-layout__container {
        padding: @size-xl;
    }
}
</style>
