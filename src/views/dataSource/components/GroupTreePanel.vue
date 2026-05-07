<template>
  <a-card class="group-panel" :title="t('dataSource.groupTitle')">
    <a-input-search v-model:value="keyword" :placeholder="t('dataSource.groupSearch')" />
    <div class="tree-wrap">
      <m-tree
        :tree-list="treeList"
        :menu-list="menuList"
        :selected-keys="selectedKeys"
        @treeItemSelect="onNodeSelect"
        @clickOnMenu="onMenuClick"
      />
    </div>
    <a-button block type="dashed" @click="emit('refresh')">{{ t('dataSource.groupRootAdd') }}</a-button>
  </a-card>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import MTree from '@/components/m-tree/index.vue'

const props = defineProps<{ groups: any[]; selectedGroupId: string | null }>()
const emit = defineEmits<{ (e: 'select', groupId: string, includeChildren: boolean): void; (e: 'refresh'): void }>()
const { t } = useI18n()
const keyword = ref('')

const menuList = [
  { key: 'addChild', label: '新增子分类' },
  { key: 'edit', label: '编辑分类' },
  { key: 'delete', label: '删除' }
]

const selectedKeys = computed(() => props.selectedGroupId ? [props.selectedGroupId] : [])

const treeList = computed(() => {
  const walk = (nodes: any[]): any[] => nodes
    .map((n) => ({ key: n.id, title: n.name, children: walk(n.children || []), raw: n }))
    .filter((n) => {
      const kw = keyword.value.trim()
      if (!kw) return true
      return String(n.title).includes(kw) || (n.children || []).length > 0
    })
  return walk(props.groups || [])
})

function onNodeSelect(node: any) {
  const raw = node.raw || {}
  const includeChildren = (node.children || []).length > 0
  emit('select', raw.id || node.key, includeChildren)
}

function onMenuClick() {
  emit('refresh')
}
</script>

<style lang="less" scoped>
.group-panel { height: 100%; }
.tree-wrap { margin: 12px 0; min-height: 320px; }
</style>
