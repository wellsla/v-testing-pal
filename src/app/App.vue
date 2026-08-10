<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppSidebar from '@/widgets/app-sidebar/ui/AppSidebar.vue'
</script>

<template>
  <div class="flex min-h-screen">
    <AppSidebar />
    <main class="flex-1"><RouterView /></main>
  </div>
</template>
