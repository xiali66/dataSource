<template>
  <a-tree
    :tree-data="treeList"
    :selected-keys="selectedKeys"
    block-node
    @select="onSelect"
    @rightClick="onRightClick"
  />
  <a-dropdown :open="menuOpen" :trigger="[]">
    <template #overlay>
      <a-menu @click="onMenuClick">
        <a-menu-item v-for="item in menuList" :key="item.key">{{ item.label }}</a-menu-item>
      </a-menu>
    </template>
    <div class="menu-anchor" :style="anchorStyle"></div>
  </a-dropdown>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'

const props = defineProps<{ treeList: any[]; menuList?: Array<{ key: string; label: string }>; selectedKeys?: string[] }>()
const emit = defineEmits<{ (e: 'clickOnMenu', key: string, node: any): void; (e: 'treeItemSelect', node: any): void }>()

const currentNode = ref<any>(null)
const menuOpen = ref(false)
const x = ref(0)
const y = ref(0)

const anchorStyle = computed(() => ({ position: 'fixed', left: `${x.value}px`, top: `${y.value}px`, width: '1px', height: '1px' }))

function onSelect(keys: string[], info: any) {
  if (keys.length) emit('treeItemSelect', info.node)
}

function onRightClick({ event, node }: any) {
  event.preventDefault()
  currentNode.value = node
  x.value = event.clientX
  y.value = event.clientY
  menuOpen.value = true
}

function onMenuClick({ key }: { key: string }) {
  emit('clickOnMenu', key, currentNode.value)
  menuOpen.value = false
}

window.addEventListener('click', () => {
  menuOpen.value = false
})
</script>

<style lang="less" scoped>
.menu-anchor { pointer-events: none; }
</style>
