import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/data-source' },
  {
    name: 'dataSource',
    path: '/data-source',
    meta: { title: '数据源管理' },
    component: () => import('@/views/dataSource/index.vue')
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
