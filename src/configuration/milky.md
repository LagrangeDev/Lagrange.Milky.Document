# Milky 相关配置

### Milky.Host

- 类型: `string`

Milky 服务监听的地址

```json5
{
    "Milky": {
        "Host": "127.0.0.1"
    }
}
```

### Milky.Port

- 类型: `number`

Milky 服务监听的端口

```json5
{
    "Milky": {
        "Port": 3000
    }
}
```

### Milky.Prefix

- 类型: `string`
- 默认值: `"/"`

Milky 服务监听的路径前缀

```json5
{
    "Milky": {
        "Prefix": "/"
    }
}
```

### Milky.UseWebSocket

- 类型: `boolean`
- 默认值: `true`

是否使用 WebSocket 服务

```json5
{
    "Milky": {
        "UseWebSocket": true
    }
}
```

### Milky.WebHook

- 类型: `object | null`
- 默认值: `null`

设置为 null 以禁用 WebHook 服务

```json5
{
    "Milky": {
        "WebHook": null
    }
}
```

#### Milky.WebHook.Url

- 类型: `string`

WebHook 目标 URL

```json5
{
    "Milky": {
        "WebHook": {
            "Url": "http://127.0.0.1:3001/webhook"
        }
    }
}
```