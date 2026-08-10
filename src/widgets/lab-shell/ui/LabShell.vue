<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { labs } from '@/entities/lab/model/labs.registry'

const props = defineProps<{
  slug: string
  variant: 'practice' | 'cases'
}>()

const lab = computed(() => labs.find((item) => item.slug === props.slug))
</script>

<template>
  <section v-if="lab" class="flex flex-col gap-6 p-8">
    <nav class="text-sm opacity-70">
      <RouterLink to="/catalog">Catálogo</RouterLink>
      <span> / {{ lab.title }}</span>
      <span v-if="variant === 'cases'"> / Casos de uso</span>
    </nav>

    <header class="flex items-start justify-between gap-4">
      <div>
        <h1 class="text-2xl font-semibold">{{ lab.title }}</h1>
        <p class="opacity-70">{{ lab.summary }}</p>
        <p class="mt-1 text-sm opacity-50">{{ lab.docSection }}</p>
      </div>

      <RouterLink v-if="variant === 'practice'" :to="`/labs/${lab.slug}/cases`">
        Casos de uso →
      </RouterLink>
      <RouterLink v-else :to="`/labs/${lab.slug}`"> ← Voltar à prática </RouterLink>
    </header>

    <slot />
  </section>

  <p v-else class="p-8">Lab não encontrado: {{ slug }}</p>
</template>
