# Q&A

## 无法监听 `0.0.0.0`

Lagrange.Milky 使用 C# 的 HttpListener 进行监听\
而 HttpListener 使用 "*" 表示监听所有接口\
更多信息参考 [Milky.Host](../configuration/milky#milkyhost)

## 非 Windows 平台使用 `localhost` 无法访问监听 `127.0.0.1` 的服务

Lagrange.Milky 使用 C# 的 HttpListener 进行监听\
受限于 HttpListener 的实现, 非 Windows 平台监听的主机地址必须和请求的 Host 请求头一致\
如这里需要把 Milky.Host 设置为 `localhost`\
更多信息参考 [Milky.Host](../configuration/milky#milkyhost)
