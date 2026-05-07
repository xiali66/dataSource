<template>
  <a-modal :open="open" :title="t('dataSource.actions.delete')" @ok="emit('confirm')" @cancel="emit('cancel')">
    {{ t('dataSource.message.confirmDelete') }}
  </a-modal>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'confirm'): void; (e: 'cancel'): void }>()
const { t } = useI18n()
</script>
