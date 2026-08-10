<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { groupLabs } from '@/entities/lab/lib/groupLabs'
import { labs } from '@/entities/lab/model/labs.registry'

const route = useRoute()
const sections = computed(() => groupLabs(labs))

function isExactPage(path: string): 'page' | undefined {
  return route.path === path ? 'page' : undefined
}

// O lab segue marcado enquanto o usuario navega nos casos de uso dele.
// O <RouterLink> nativo nao faz isso: so marca correspondencia exata.
function isLabPage(slug: string): 'page' | undefined {
  const base = `/labs/${slug}`
  return route.path === base || route.path.startsWith(`${base}/`) ? 'page' : undefined
}
</script>

<template>
  <aside class="flex w-60 shrink-0 flex-col gap-4 border-r p-4">
    <p class="text-lg font-semibold">v-testing-pal</p>

    <nav class="flex flex-col gap-1">
      <RouterLink to="/" data-testid="nav-home" :aria-current="isExactPage('/')"> Home </RouterLink>
      <RouterLink to="/catalog" data-testid="nav-catalog" :aria-current="isExactPage('/catalog')">
        Catálogo
      </RouterLink>
    </nav>

    <div v-for="section in sections" :key="section.group" class="flex flex-col gap-1">
      <p class="text-xs uppercase opacity-50">{{ section.label }}</p>
      <RouterLink
        v-for="lab in section.labs"
        :key="lab.slug"
        :to="`/labs/${lab.slug}`"
        :data-testid="`nav-lab-${lab.slug}`"
        :aria-current="isLabPage(lab.slug)"
        class="pl-2 text-sm"
      >
        {{ lab.title }}
      </RouterLink>
    </div>
  </aside>
</template>
