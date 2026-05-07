<template>
  <a-drawer :open="open" :title="t('dataSource.form.viewTitle')" width="520" @close="emit('close')">
    <a-descriptions :column="1" bordered size="small">
      <a-descriptions-item :label="t('dataSource.form.name')">{{ record?.name }}</a-descriptions-item>
      <a-descriptions-item :label="t('dataSource.form.type')">{{ record?.type }}</a-descriptions-item>
      <a-descriptions-item :label="t('dataSource.form.driverClass')">{{ record?.driverClass }}</a-descriptions-item>
      <a-descriptions-item :label="t('dataSource.form.url')">{{ record?.url }}</a-descriptions-item>
      <a-descriptions-item :label="t('dataSource.form.username')">{{ record?.username }}</a-descriptions-item>
      <a-descriptions-item :label="t('dataSource.form.enabled')">{{ record?.enabled ? 'ON' : 'OFF' }}</a-descriptions-item>
      <a-descriptions-item :label="t('dataSource.form.description')">{{ record?.description }}</a-descriptions-item>
    </a-descriptions>
  </a-drawer>
</template>

<script lang="ts" setup>
import { useI18n } from 'vue-i18n'
defineProps<{ open: boolean; record: any | null }>()
const emit = defineEmits<{ (e: 'close'): void }>()
const { t } = useI18n()
</script>
