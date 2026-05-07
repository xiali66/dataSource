<template>
  <m-table
    ref="tableRef"
    tid="dataSourceTable"
    :get-columns="getColumns"
    :get-all-columns="getAllColumns"
    :save-columns="saveColumns"
    :reset-columns="resetColumns"
    :api="api"
    :params="params"
    @selection-change="(keys) => emit('selectionChange', keys)"
  >
    <template #toolTitle>{{ t('dataSource.tableTitle') }}</template>
    <template #toolExtra>
      <a-space>
        <a-button type="primary" @click="emit('create')">{{ t('dataSource.actions.create') }}</a-button>
        <a-button danger @click="emit('batchDelete')">{{ t('dataSource.actions.delete') }}</a-button>
      </a-space>
    </template>
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'operation'">
        <a-space>
          <a @click="emit('view', record)">{{ t('dataSource.actions.view') }}</a>
          <a @click="emit('edit', record)">{{ t('dataSource.actions.edit') }}</a>
        </a-space>
      </template>
      <template v-else-if="column.dataIndex === 'enabled'">
        <a-switch :checked="record.enabled" @change="(checked) => emit('toggleEnabled', record, checked)" />
      </template>
    </template>
  </m-table>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import MTable from '@/components/m-table/index.vue'

defineProps<{ api: (params?: Record<string, unknown>) => Promise<{ total: number; list: any[] }>; params: Record<string, unknown> }>()
const emit = defineEmits<{
  (e: 'create'): void
  (e: 'batchDelete'): void
  (e: 'view', record: any): void
  (e: 'edit', record: any): void
  (e: 'toggleEnabled', record: any, checked: boolean): void
  (e: 'selectionChange', keys: string[]): void
}>()

const { t } = useI18n()
const tableRef = ref<any>()
function getColumns() { return getAllColumns() }
function getAllColumns() {
  return [
    { title: t('dataSource.table.name'), dataIndex: 'name', ellipsis: true },
    { title: t('dataSource.table.type'), dataIndex: 'type' },
    { title: t('dataSource.table.status'), dataIndex: 'status' },
    { title: t('dataSource.table.creator'), dataIndex: 'creator' },
    { title: t('dataSource.table.enabled'), dataIndex: 'enabled' },
    { title: t('dataSource.table.updateTime'), dataIndex: 'updateTime' },
    { title: t('dataSource.table.operation'), key: 'operation' }
  ]
}
function saveColumns() {}
function resetColumns() {}
function reload() { tableRef.value?.reloadFn() }
function resetAndReload() { tableRef.value?.setPageConfig(1); tableRef.value?.reloadFn() }
defineExpose({ reload, resetAndReload })
</script>
