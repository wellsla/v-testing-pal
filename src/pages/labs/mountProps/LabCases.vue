<script setup lang="ts">
import LabShell from "@/features/lab/components/LabShell.vue"
</script>

<template>
    <lab-shell
        slug="mount-props"
        variant="cases"
    >
        <ol class="lab-cases">
            <li class="lab-cases__item">
                <strong>Card de produto no checkout</strong>
                <p class="lab-cases__description">
                    O card recebe nome, preço e um selo opcional de promoção. Monte com e sem o selo.
                </p>
            </li>
            <li class="lab-cases__item">
                <strong>Etiqueta de status vinda da API</strong>
                <p class="lab-cases__description">
                    A severidade da etiqueta depende do status recebido. Escreva um caso por status possível.
                </p>
            </li>
        </ol>
    </lab-shell>
</template>

<style scoped>
.lab-cases {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin: 0;
    padding-left: 1.25rem;
}

.lab-cases__description {
    margin: 0.25rem 0 0;
    color: var(--p-text-muted-color);
}
</style>
