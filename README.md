# 充电桩

## 后台

### Route Handlers

Route Handler 供非nextjs客户端使用

其中:

- 不操作cookie
- 不操作nextjs缓存
- 使用jwt作为鉴权凭证

### Server Actions

Server Actions供Next.js网页面使用, 为内部提供完全的TS类型

- client: 使用react-query调用server actions
- client: 使用react-form 加强原生form
- server: 全部交互走server actions以提供完整框架能力
- server: 使用RSC + cookie进行路由鉴权
