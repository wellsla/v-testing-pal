<script setup lang="ts">
import { computed } from 'vue'
import { useProgressStore } from '@/entities/lab-progress/model/progress.store'
import type { LabStatus } from '@/entities/lab-progress/model/progress.types'
import { CustomSelect, type SelectOption } from '@/shared/ui'

const props = defineProps<{
  slug: string
}>()

const store = useProgressStore()

const options: SelectOption[] = [
  { label: 'A fazer', value: 'todo' },
  { label: 'Estudando', value: 'doing' },
  { label: 'Concluído', value: 'done' },
]

const status = computed<string>({
  get: () => store.statusOf(props.slug),
  set: (value) => store.setStatus(props.slug, value as LabStatus),
})
</script>

<template>
  <CustomSelect v-model="status" :options="options" aria-label="Status do lab" />
</template>
