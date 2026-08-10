<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { labs } from '@/entities/lab/model/labs.registry'
import { useProgressStore } from '@/entities/lab-progress/model/progress.store'
import LabStatusSelect from '@/features/set-lab-status/ui/LabStatusSelect.vue'
import { CustomProgressBar } from '@/shared/ui'

const store = useProgressStore()

const slugs = computed(() => labs.map((lab) => lab.slug))
const done = computed(() => store.doneCount(slugs.value))
const percent = computed(() => (labs.length === 0 ? 0 : (done.value / labs.length) * 100))
</script>

<template>
  <section class="flex flex-col gap-8 p-8">
    <header>
      <h1 class="text-2xl font-semibold">v-testing-pal</h1>
      <p class="opacity-70">Laboratório de testes de frontend.</p>
    </header>

    <div class="flex flex-col gap-2">
      <p data-testid="progress-summary" class="text-sm">
        Progresso: {{ done }}/{{ labs.length }} labs concluídos
      </p>
      <CustomProgressBar :value="percent" />
    </div>

    <ul class="flex flex-col gap-3">
      <li v-for="lab in labs" :key="lab.slug" class="flex items-center justify-between gap-4">
        <div>
          <RouterLink :to="`/labs/${lab.slug}`" class="font-medium">{{ lab.title }}</RouterLink>
          <p class="text-sm opacity-60">{{ lab.docSection }}</p>
        </div>
        <LabStatusSelect :slug="lab.slug" />
      </li>
    </ul>

    <div class="rounded border p-4">
      <h2 class="mb-2 font-medium">Como adicionar um lab</h2>
      <ol class="list-decimal pl-5 text-sm opacity-80">
        <li>Adicione uma entrada em <code>entities/lab/model/labs.registry.ts</code></li>
        <li>Crie a pasta <code>pages/labs/&lt;slug&gt;/ui/</code></li>
        <li>Escreva <code>PracticePage.vue</code> e <code>CasesPage.vue</code></li>
        <li>Escreva o <code>.spec.ts</code> ao lado, usando o lab mount-props como gabarito</li>
      </ol>
    </div>
  </section>
</template>
