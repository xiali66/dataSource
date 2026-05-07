<template>
  <a-drawer :open="open" :title="title" width="560" @close="emit('close')">
    <a-form layout="vertical" :model="formState">
      <a-form-item :label="t('dataSource.form.name')"><a-input v-model:value="formState.name" :disabled="mode==='edit'" /></a-form-item>
      <a-form-item :label="t('dataSource.form.type')"><a-select v-model:value="formState.type" :options="typeOptions" /></a-form-item>
      <a-form-item :label="t('dataSource.form.description')"><a-textarea v-model:value="formState.description" :rows="3" /></a-form-item>
      <a-form-item :label="t('dataSource.form.driverClass')"><a-input v-model:value="formState.driverClass" /></a-form-item>
      <a-form-item :label="t('dataSource.form.url')"><a-input v-model:value="formState.url" /></a-form-item>
      <a-form-item :label="t('dataSource.form.username')"><a-input v-model:value="formState.username" /></a-form-item>
      <a-form-item :label="t('dataSource.form.password')"><a-input-password v-model:value="formState.password" /></a-form-item>
      <a-form-item :label="t('dataSource.form.enabled')"><a-switch v-model:checked="formState.enabled" /></a-form-item>
    </a-form>
    <template #footer>
      <a-space>
        <a-button @click="emit('test', { ...formState })">{{ t('dataSource.form.testConnection') }}</a-button>
        <a-button @click="emit('close')">{{ t('dataSource.form.cancel') }}</a-button>
        <a-button type="primary" @click="emit('submit', { ...formState })">{{ t('dataSource.form.confirm') }}</a-button>
      </a-space>
    </template>
  </a-drawer>
</template>

<script lang="ts" setup>
import { computed, reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ open: boolean; mode: 'create' | 'edit'; record: any | null }>()
const emit = defineEmits<{ (e: 'close'): void; (e: 'submit', payload: any): void; (e: 'test', payload: any): void }>()
const { t } = useI18n()

const typeOptions = ['MySQL', 'Oracle', 'GaussDB', 'Dameng', 'SqlServer'].map((v) => ({ label: v, value: v }))
const formState = reactive({ name: '', type: 'MySQL', description: '', driverClass: '', url: '', username: '', password: '', enabled: true })
const title = computed(() => props.mode === 'create' ? t('dataSource.form.createTitle') : t('dataSource.form.editTitle'))

watch(() => props.record, (v) => {
  if (!v) return
  formState.name = v.name || ''
  formState.type = v.type || 'MySQL'
  formState.description = v.description || ''
  formState.driverClass = v.driverClass || ''
  formState.url = v.url || ''
  formState.username = v.username || ''
  formState.password = props.mode === 'edit' ? '******' : ''
  formState.enabled = v.enabled ?? true
}, { immediate: true })
</script>
