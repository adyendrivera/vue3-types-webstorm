<script setup lang="ts">
export interface MyCardProps {
  /** Title shown in the card header */
  title?: string
  /** Visual variant of the card */
  variant?: 'default' | 'outlined' | 'elevated'
  /** Whether the card is disabled */
  disabled?: boolean
}

export interface MyCardEmits {
  /** Fired when the card is clicked */
  (e: 'click', event: MouseEvent): void
  /** Fired when the card is closed */
  (e: 'close'): void
  /** Fired when the selection changes */
  (e: 'update:selected', value: boolean): void
}

export interface MyCardSlots {
  /** Main card content */
  default(props: {}): any
  /** Custom header content */
  header(props: { title: string }): any
  /** Footer content */
  footer(props: { disabled: boolean }): any
}

withDefaults(defineProps<MyCardProps>(), { title: '', variant: 'default', disabled: false })
defineEmits<MyCardEmits>()
defineSlots<MyCardSlots>()
</script>

<template>
  <div><slot name="header" :title="title" /><slot /><slot name="footer" :disabled="disabled" /></div>
</template>
