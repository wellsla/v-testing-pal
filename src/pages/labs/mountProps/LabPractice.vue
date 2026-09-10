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

            <div class="lab-practice__preview">
                <span class="lab-practice__preview-label">Resultado</span>
                <pipe-tag :value="label" />
            </div>
        </div>
    </lab-shell>
</template>

<style scoped>
.lab-practice {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    align-items: flex-start;
    padding: 1.5rem;
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-border-radius-lg);
}

.lab-practice__field {
    display: flex;
    flex-direction: column;
    gap: 0.375rem;
}

.lab-practice__label {
    font-size: 0.8125rem;
    font-weight: 550;
}

.lab-practice__input {
    width: 16rem;
    padding: 0.5rem 0.75rem;
    font: inherit;
    font-size: var(--p-form-field-font-size);
    color: inherit;
    background: var(--p-content-background);
    border: 1px solid var(--p-content-border-color);
    border-radius: var(--p-form-field-border-radius);
    transition: border-color 0.15s ease;
}

.lab-practice__input:hover {
    border-color: var(--p-surface-400);
}

/* O painel de resultado separa o que se digita do que se observa no teste. */
.lab-practice__preview {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
    padding-top: 1.25rem;
    border-top: 1px dashed var(--p-content-border-color);
}

.lab-practice__preview-label {
    font-size: 0.6875rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--p-text-muted-color);
}
</style>
