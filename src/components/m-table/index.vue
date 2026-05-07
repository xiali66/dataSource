<template>
  <a-card>
    <template #title><slot name="toolTitle" /></template>
    <template #extra><slot name="toolExtra" /></template>
    <a-table
      row-key="id"
      :columns="columns"
      :data-source="state.list"
      :loading="state.loading"
      :pagination="pagination"
      :row-selection="rowSelection"
      @change="onTableChange"
    >
      <template #bodyCell="slotProps"><slot name="bodyCell" v-bind="slotProps" /></template>
    </a-table>
  </a-card>
</template>

<script lang="ts" setup>
import { computed, onMounted, reactive } from 'vue'

const props = defineProps<{
  tid: string
  getColumns: () => any[]
  getAllColumns: () => any[]
  saveColumns: (columns: any[]) => void
  resetColumns: () => void
  api: (params?: Record<string, unknown>) => Promise<{ total: number; list: any[] }>
  params?: Record<string, unknown>
}>()

const emit = defineEmits<{ (e: 'selectionChange', keys: string[]): void }>()

const state = reactive({ pageNum: 1, pageSize: 10, total: 0, list: [] as any[], loading: false, selectedRowKeys: [] as string[] })
const columns = computed(() => props.getColumns())

const pagination = computed(() => ({
  current: state.pageNum,
  pageSize: state.pageSize,
  total: state.total,
  showSizeChanger: true
}))

const rowSelection = computed(() => ({
  selectedRowKeys: state.selectedRowKeys,
  onChange: (keys: string[]) => {
    state.selectedRowKeys = keys
    emit('selectionChange', keys)
  }
}))

function onTableChange(page: { current?: number; pageSize?: number }) {
  state.pageNum = page.current || 1
  state.pageSize = page.pageSize || 10
  reloadFn()
}

async function reloadFn(extra?: Record<string, unknown>) {
  state.loading = true
  try {
    const data = await props.api({ pageNum: state.pageNum, pageSize: state.pageSize, ...(props.params || {}), ...(extra || {}) })
    state.total = data.total || 0
    state.list = data.list || []
  } finally {
    state.loading = false
  }
}

function setPageConfig(pageNum: number) {
  state.pageNum = pageNum
}

onMounted(() => reloadFn())
defineExpose({ setPageConfig, reloadFn })
</script>
