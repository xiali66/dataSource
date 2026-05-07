import { createI18n } from 'vue-i18n'
import zhCN from './zh-CN/dataSource'
import zhHK from './zh-HK/dataSource'
import enUS from './en-US/dataSource'

export default createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'en-US',
  messages: {
    'zh-CN': zhCN,
    'zh-HK': zhHK,
    'en-US': enUS
  }
})
