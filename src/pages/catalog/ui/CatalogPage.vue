<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { groupLabs } from '@/entities/lab/lib/groupLabs'
import { labs } from '@/entities/lab/model/labs.registry'
import { CustomCard, CustomTag } from '@/shared/ui'

const sections = computed(() => groupLabs(labs))
</script>

<template>
  <section class="flex flex-col gap-8 p-8">
    <header>
      <h1 class="text-2xl font-semibold">Catálogo de testes</h1>
      <p class="opacity-70">Cada card abre um laboratório de prática.</p>
    </header>

    <div v-for="section in sections" :key="section.group" class="flex flex-col gap-3">
      <h2 class="text-lg font-medium">{{ section.label }}</h2>

      <div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <RouterLink v-for="lab in section.labs" :key="lab.slug" :to="`/labs/${lab.slug}`">
          <CustomCard>
            <template #title>{{ lab.title }}</template>
            <template #subtitle>
              <CustomTag :value="section.label" severity="secondary" />
            </template>
            <template #content>{{ lab.summary }}</template>
            <template #footer>
              <span class="text-sm opacity-60">{{ lab.docSection }}</span>
            </template>
          </CustomCard>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
