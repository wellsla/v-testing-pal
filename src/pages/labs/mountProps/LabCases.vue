<script setup lang="ts">
import LabShell from "@/features/lab/components/LabShell.vue"
</script>

<template>
    <lab-shell
        slug="mount-props"
        variant="cases"
    >
        <ol class="lab-cases d-flex flex-column gap-md">
            <li class="lab-cases__item surface-card p-lg">
                <strong>Card de produto no checkout</strong>
                <p class="lab-cases__description fs-md text-muted m-t-xs">
                    O card recebe nome, preço e um selo opcional de promoção. Monte com e sem o selo.
                </p>
            </li>
            <li class="lab-cases__item surface-card p-lg">
                <strong>Etiqueta de status vinda da API</strong>
                <p class="lab-cases__description fs-md text-muted m-t-xs">
                    A severidade da etiqueta depende do status recebido. Escreva um caso por status possível.
                </p>
            </li>
        </ol>
    </lab-shell>
</template>

<style lang="less" scoped>
@import "@/assets/styles/variables.less";

.lab-cases {
    padding-left: @size-xl;

    &__item::marker {
        font-weight: @font-weight-semibold;
        color: var(--app-color-text-muted);
    }
}
</style>
