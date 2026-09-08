<script setup lang="ts">
import { ref } from "vue"

import LabShell from "@/features/lab/components/LabShell.vue"
import PipeTag from "@/components/PipeTag/PipeTag.vue"

const label = ref("Vitest")
</script>

<template>
    <lab-shell
        slug="mount-props"
        variant="practice"
    >
        <div class="lab-practice">
            <label class="lab-practice__field">
                <span class="lab-practice__label">Valor da prop</span>
                <input
                    v-model="label"
                    class="lab-practice__input"
                    pipe-test-id="tag-label"
                >
            </label>

            <pipe-tag :value="label" />
        </div>
    </lab-shell>
</template>

<style scoped>
.lab-practice {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
}

.lab-practice__field {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
}

.lab-practice__label {
    font-size: 0.875rem;
}

.lab-practice__input {
    width: 16rem;
    padding: 0.25rem 0.5rem;
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-border-radius-md, 6px);
}
</style>
