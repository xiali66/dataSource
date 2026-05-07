import { http } from '@/utils/http/axios'

// 获取分组树（左侧树初始化）
export const getGroupTree = () => http.get({ url: '/api/datasource/group/tree' })

// 分组模糊搜索（仅过滤左侧树展示）
export const searchGroupTree = (keyword: string) =>
  http.get({ url: '/api/datasource/group/search', params: { keyword: keyword.trim() } })

// 新增分组（请求体需包含 tenantId）
export const createGroup = (data: any) => http.post({ url: '/api/datasource/group', data })

// 编辑分组名称等信息
export const updateGroup = (id: string, data: any) => http.put({ url: `/api/datasource/group/${id}`, data })

// 删除分组（后端按规则校验是否可删）
export const deleteGroup = (id: string, data: any) =>
  http.delete({ url: `/api/datasource/group/${id}`, data })

// 更新分组绑定状态（通常由其他模块调用）
export const updateGroupBindStatus = (id: string, data: any) =>
  http.put({ url: `/api/datasource/group/${id}/bind-status`, data })

// 分页查询数据源列表（POST，请求体携带 pageNum/pageSize/groupId/includeDescendants/tenantId）
export const getDataSourcePage = (data: any) => http.post({ url: '/api/datasource/page', data })

// 新建数据源
export const createDataSource = (data: any) => http.post({ url: '/api/datasource', data })

// 编辑数据源（name 不可修改，password 传 "*******" 表示不改密）
export const updateDataSource = (id: string, data: any) => http.put({ url: `/api/datasource/${id}`, data })

// 查询数据源详情（用于查看抽屉/编辑前回填）
export const getDataSourceDetail = (id: string) => http.get({ url: `/api/datasource/${id}` })

// 删除单条数据源
export const deleteDataSource = (id: string, data: any) =>
  http.delete({ url: `/api/datasource/${id}`, data })

// 批量删除数据源（ids + tenantId）
export const batchDeleteDataSource = (data: { ids: string[]; tenantId: string }) =>
  http.delete({ url: '/api/datasource/batch', data })

// 启停切换（后端根据当前值自动 toggle，不需要前端传 enabled）
export const toggleDataSourceEnabled = (id: string, data: { tenantId: string }) =>
  http.put({ url: `/api/datasource/${id}/toggle-enable`, data })

// 更新数据源绑定状态（通常由任务/作业模块回调）
export const updateDataSourceBindStatus = (id: string, data: any) =>
  http.put({ url: `/api/datasource/${id}/bind-status`, data })

// 测试连接（不落库；若传 datasourceId 则联动更新 connectionStatus）
export const testDataSourceConnection = (data: any) =>
  http.post({ url: '/api/datasource/test-connection', data })
