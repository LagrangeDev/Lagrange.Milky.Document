# 对接框架

## 对接 Koishi

1. 在 Koishi 插件市场搜索并安装 adapter-milky
2. 配置 adapter-milky，`endpoint` 配置项填写 Lagrange.Milky 的 Milky 服务的地址（如 http://127.0.0.1:3000），`token` 配置项填写 Milky 服务的 access token（没有则不填写）
3. 启用 adapter-milky，即可使 Koishi 连接到 Lagrange.Milky