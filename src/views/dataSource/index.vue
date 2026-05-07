<template>
  <page-container>
    <a-card :title="t('dataSource.pageTitle')" :bordered="false">
      <div class="layout">
        <div class="left">
          <GroupTreePanel
            :groups="groups"
            :selected-group-id="state.selectedGroupId"
            @select="onGroupSelect"
            @refresh="loadGroups"
          />
        </div>
        <div class="right">
          <SourceTablePanel
            ref="tablePanelRef"
            :api="querySourcePage"
            :params="tableParams"
            @create="onCreate"
            @batchDelete="onBatchDelete"
            @view="onView"
            @edit="onEdit"
            @toggleEnabled="onToggleEnabled"
            @selectionChange="(keys) => (state.selectedRowKeys = keys)"
          />
        </div>
      </div>
    </a-card>

    <SourceFormDrawer
      :open="state.drawerVisible"
      :mode="state.formMode"
      :record="state.currentRecord"
      @close="state.drawerVisible = false"
      @submit="onSubmit"
      @test="onTestConnection"
    />
    <SourceViewDrawer :open="state.viewVisible" :record="state.currentRecord" @close="state.viewVisible = false" />
    <DeleteConfirmModal :open="state.deleteOpen" @confirm="confirmDelete" @cancel="state.deleteOpen = false" />
  </page-container>
</template>

<script lang="ts" setup>
import { computed, reactive, ref } from 'vue'
import { message } from 'ant-design-vue'
import { useI18n } from 'vue-i18n'
import PageContainer from '@/components/page-container/index.vue'
import {
  batchDeleteDataSource,
  createDataSource,
  getDataSourceDetail,
  getDataSourcePage,
  getGroupTree,
  testDataSourceConnection,
  toggleDataSourceEnabled,
  updateDataSource
} from '@/api/model/dataSource'
import GroupTreePanel from './components/GroupTreePanel.vue'
import SourceTablePanel from './components/SourceTablePanel.vue'
import SourceFormDrawer from './components/SourceFormDrawer.vue'
import SourceViewDrawer from './components/SourceViewDrawer.vue'
import DeleteConfirmModal from './components/DeleteConfirmModal.vue'

const TENANT_ID = 'tenant-001'

const { t } = useI18n()
const tablePanelRef = ref<InstanceType<typeof SourceTablePanel>>()

const state = reactive({
  selectedGroupId: null as string | null,
  includeChildren: true,
  selectedRowKeys: [] as string[],
  formMode: 'create' as 'create' | 'edit',
  drawerVisible: false,
  viewVisible: false,
  deleteOpen: false,
  currentRecord: null as any | null
})

const groups = ref<any[]>([])

const tableParams = computed(() => ({
  groupId: state.selectedGroupId ? Number(state.selectedGroupId) : undefined,
  includeDescendants: state.includeChildren
}))

async function loadGroups() {
  try {
    const res: any = await getGroupTree()
    groups.value = res?.data || []
  } catch {
    message.error('分组加载失败')
  }
}

async function querySourcePage(params?: Record<string, unknown>) {
  const payload = {
    groupId: params?.groupId,
    includeDescendants: params?.includeDescendants ?? false,
    pageNum: params?.pageNum || 1,
    pageSize: params?.pageSize || 10,
    tenantId: TENANT_ID
  }
  const res: any = await getDataSourcePage(payload)
  const pageData = res?.data || {}
  const records = pageData.records || []
  return {
    total: pageData.total || 0,
    list: records.map((item: any) => ({
      id: String(item.id),
      groupId: String(item.groupId),
      name: item.name,
      type: item.type,
      status: item.connectionStatus,
      creator: item.createdBy,
      enabled: item.enabled,
      updateTime: item.updatedAt
    }))
  }
}

function onGroupSelect(groupId: string, includeChildren: boolean) {
  state.selectedGroupId = groupId
  state.includeChildren = includeChildren
  tablePanelRef.value?.resetAndReload()
}

function onCreate() {
  state.formMode = 'create'
  state.currentRecord = null
  state.drawerVisible = true
}

async function onEdit(record: any) {
  state.formMode = 'edit'
  try {
    const res: any = await getDataSourceDetail(record.id)
    state.currentRecord = res?.data || { ...record }
  } catch {
    state.currentRecord = { ...record }
    message.error('详情加载失败')
  }
  state.drawerVisible = true
}

async function onView(record: any) {
  try {
    const res: any = await getDataSourceDetail(record.id)
    state.currentRecord = res?.data || { ...record }
  } catch {
    state.currentRecord = { ...record }
    message.error('详情加载失败')
  }
  state.viewVisible = true
}

function onBatchDelete() {
  if (state.selectedRowKeys.length) state.deleteOpen = true
}

async function confirmDelete() {
  try {
    await batchDeleteDataSource({
      ids: state.selectedRowKeys.map((id) => Number(id)),
      tenantId: TENANT_ID
    })
    state.selectedRowKeys = []
    state.deleteOpen = false
    message.success(t('dataSource.message.deleteSuccess'))
    tablePanelRef.value?.reload()
  } catch {
    message.error('删除失败')
  }
}

async function onToggleEnabled(record: any) {
  try {
    await toggleDataSourceEnabled(String(record.id), { tenantId: TENANT_ID })
    message.success(t('dataSource.message.toggleSuccess'))
    tablePanelRef.value?.reload()
  } catch {
    message.error('状态更新失败')
    tablePanelRef.value?.reload()
  }
}

async function onSubmit(payload: any) {
  const basePayload = {
    groupId: state.selectedGroupId ? Number(state.selectedGroupId) : payload.groupId,
    type: payload.type,
    driverClass: payload.driverClass,
    url: payload.url,
    username: payload.username,
    password: payload.password,
    enabled: payload.enabled,
    description: payload.description,
    tenantId: TENANT_ID
  }
  try {
    if (state.formMode === 'create') {
      await createDataSource({ ...basePayload, name: payload.name })
      message.success(t('dataSource.message.createSuccess'))
    } else if (state.currentRecord?.id) {
      await updateDataSource(String(state.currentRecord.id), basePayload)
      message.success(t('dataSource.message.editSuccess'))
    }
    state.drawerVisible = false
    tablePanelRef.value?.reload()
  } catch {
    message.error('保存失败')
  }
}

async function onTestConnection(payload: any) {
  try {
    const res: any = await testDataSourceConnection({
      type: payload.type,
      driverClass: payload.driverClass,
      url: payload.url,
      username: payload.username,
      password: payload.password,
      datasourceId: state.formMode === 'edit' ? state.currentRecord?.id : null,
      tenantId: TENANT_ID
    })
    if (res?.data?.success) {
      message.success(t('dataSource.message.testSuccess'))
    } else {
      message.error(res?.data?.reason || '连接失败')
    }
    tablePanelRef.value?.reload()
  } catch {
    message.error('连接测试失败')
  }
}

loadGroups()
</script>

<style lang="less" scoped>
.layout {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 16px;
}

.left,
.right {
  min-height: calc(100vh - 180px);
}
</style>
