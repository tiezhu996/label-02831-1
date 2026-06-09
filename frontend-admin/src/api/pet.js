import request from '@/utils/request'

// 宠物相关 API
// 注意：URL 路径暂时保留为空置状态，待后端接口确定后补充
export const petApi = {
  // 获取宠物列表
  getList(params) {
    return request.get('/pet/list', { params })
  },

  // 获取宠物详情
  getDetail(id) {
    return request.get(`/pet/${id}`)
  },

  // 添加宠物
  add(data) {
    return request.post('/pet', data)
  },

  // 更新宠物信息
  update(id, data) {
    return request.put(`/pet/${id}`, data)
  },

  // 删除宠物
  delete(id) {
    return request.delete(`/pet/${id}`)
  },

  // 批量删除宠物
  batchDelete(ids) {
    return request.delete('/pet/batch', { data: { ids } })
  }
}
