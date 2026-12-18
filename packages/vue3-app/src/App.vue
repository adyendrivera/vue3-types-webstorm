<script setup lang="ts">
import { ref } from 'vue'
import { MyCard } from 'vue3-library'

const lastEvent = ref('none')
const selected = ref(false)
</script>

<template>
  <main>
    <h1>vue3-app</h1>

    <MyCard
      variant=""
      title="Hello from the library"
      @click="lastEvent = 'click'"
      @close="lastEvent = 'close'"
      @update:selected="(value) => (selected = value)"
    >
      <template #header="{ title }">Custom header: {{ title }}</template>
      Default slot content
      <template #footer="{ disabled }">Footer (disabled: {{ disabled }})</template>
    </MyCard>

    <p>Last event: {{ lastEvent }} · selected: {{ selected }}</p>
  </main>
</template>
