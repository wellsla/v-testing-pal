<script setup lang="ts">
import { RouterView } from "vue-router"

import AppSidebar from "@/layouts/components/AppSidebar.vue"
</script>

<template>
    <div class="default-layout">
        <app-sidebar />

        <main class="default-layout__content">
            <router-view />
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
</style>
