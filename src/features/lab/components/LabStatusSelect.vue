<script setup lang="ts">
import { computed } from "vue"

import PipeSelect from "@/components/PipeSelect/PipeSelect.vue"
import { useLabProgressStore } from "@/store/pinia/modules/labProgress.ts"
import { LAB_STATUS_OPTIONS } from "@/services/lab/enums/options.ts"
import type { LabStatusEnum } from "@/services/lab/enums/index.ts"

const props = defineProps<{
    slug: string
}>()

const labProgressStore = useLabProgressStore()

const status = computed<string>({
    get: () => labProgressStore.statusOf(props.slug),
    set: (value) => labProgressStore.setStatus(props.slug, value as LabStatusEnum),
})
</script>

<template>
    <pipe-select
        v-model="status"
        class="lab-status-select"
        :options="LAB_STATUS_OPTIONS"
        aria-label="Status do lab"
    />
</template>
