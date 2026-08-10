<script setup lang="ts">
import { ref } from 'vue'
import LabShell from '@/widgets/lab-shell/ui/LabShell.vue'
import { CustomTag } from '@/shared/ui'

const label = ref('Vitest')
</script>

<template>
  <LabShell slug="mount-props" variant="practice">
    <div class="flex flex-col gap-4">
      <label class="flex flex-col gap-1">
        <span class="text-sm">Valor da prop</span>
        <input v-model="label" data-testid="tag-label" class="w-64 rounded border px-2 py-1" />
      </label>

      <CustomTag :value="label" />
    </div>
  </LabShell>
</template>
