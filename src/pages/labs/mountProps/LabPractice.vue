<script setup lang="ts">
import { ref } from "vue"

import LabShell from "@/features/lab/components/LabShell.vue"
import BaseTag from "@/components/BaseTag/BaseTag.vue"

const label = ref("Vitest")
</script>

<template>
    <lab-shell
        slug="mount-props"
        variant="practice"
    >
        <div class="lab-practice surface-card d-flex flex-column align-items-start gap-lg p-xl">
            <label class="lab-practice__field d-flex flex-column gap-xs">
                <span class="lab-practice__label fs-sm fw-medium">Valor da prop</span>
                <input
                    v-model="label"
                    class="lab-practice__input"
                    data-testid="tag-label"
                >
            </label>

            <div class="lab-practice__preview d-flex align-items-center gap-md w-100 p-t-lg">
                <span class="lab-practice__preview-label text-eyebrow">Resultado</span>
                <base-tag :value="label" />
            </div>
        </div>
    </lab-shell>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.lab-practice {
    &__input {
        width: 16rem;
        padding: @size-sm @size-md;
        font: inherit;
        font-size: var(--p-form-field-font-size);
        color: inherit;
        background: var(--p-content-background);
        border: 1px solid var(--p-content-border-color);
        border-radius: var(--p-form-field-border-radius);
        transition: border-color 0.15s ease;

        &:hover {
            border-color: var(--p-text-muted-color);
        }
    }

    // O painel de resultado separa o que se digita do que se observa no teste.
    &__preview {
        border-top: 1px dashed var(--p-content-border-color);
    }
}
</style>
