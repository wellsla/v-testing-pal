<script setup lang="ts">
import LabShell from '@/widgets/lab-shell/ui/LabShell.vue'
</script>

<template>
  <LabShell slug="mount-props" variant="cases">
    <ol class="flex list-decimal flex-col gap-3 pl-5">
      <li>
        <strong>Card de produto no checkout</strong>
        <p class="opacity-70">
          O card recebe nome, preço e um selo opcional de promoção. Monte com e sem o selo.
        </p>
      </li>
      <li>
        <strong>Badge de status vindo da API</strong>
        <p class="opacity-70">
          A severidade da tag depende do status recebido. Escreva um caso por status possível.
        </p>
      </li>
    </ol>
  </LabShell>
</template>
