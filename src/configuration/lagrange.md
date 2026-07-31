# Lagrange.Core 相关配置

## Lagrange.Protocol.Signer.BaseUrl

- 类型: `string`
- 默认值: `"https://sign.lagrangecore.org/api/"`

签名的服务器基本路径, 应当使用 / 结尾

```json5
{
    "Lagrange": {
        "Protocol": {
            "Signer": {
                "BaseUrl": "https://sign.lagrangecore.org/api/",
            }
        }
    }
}
```

## Lagrange.Protocol.Signer.Token

- 类型: `string`
- 默认值: `""`

连接签名服务器所需要的 Token

```json5
{
    "Lagrange": {
        "Protocol": {
            "Signer": {
                "Token": "",
            }
        }
    }
}
```

## Lagrange.Protocol.Signer.ProxyUrl

- 类型: `string?`
- 默认值: `null`

连接签名服务器使用的代理地址\
仅支持 Http

```json5
{
    "Lagrange": {
        "Protocol": {
            "Signer": {
                "ProxyUrl": null,
            }
        }
    }
}
```

## Lagrange.Login.Uin

- 类型: `ulong`
- 默认值: `0`

要登陆的 Uin, 必须正确填写\
否则可能被签名拒绝或无法自动登录

```json5
{
    "Lagrange": {
        "Login": {
            "Uin": 0
        }
    }
}
```

## Lagrange.Login.Password

- 类型: `string?`
- 默认值: `null`

登录的 Uin 对应的密码\
不填使用 QrCode 登录

```json5
{
    "Lagrange": {
        "Login": {
            "Password": null
        }
    }
}
```

## Lagrange.Login.AutoReLogin

- 类型: `boolean`
- 默认值: `true`

自动重新登录

```json5
{
    "Lagrange": {
        "Login": {
            "AutoReLogin": true
        }
    }
}
```

## Lagrange.Login.UseOnlineCaptchResolver

- 类型: `boolean`
- 默认值: `true`

是否使用线上验证码解决器\
它可以在你解决验证码后自动回报到 Lagrange.Milky\
设置为 false 则需要手动抓取所需数据

```json5
{
    "Lagrange": {
        "Login": {
            "UseOnlineCaptchResolver": true
        }
    }
}
```

## Lagrange.Server.AutoReconnect

- 类型: `boolean`
- 默认值: `true`

是否自动重新连接到服务器

```json5
{
    "Lagrange": {
        "Server": {
            "AutoReconnect": true
        }
    }
}
```

## Lagrange.Server.UseIPv6Network

- 类型: `boolean`
- 默认值: `false`

是否使用 IPv6 地址

```json5
{
    "Lagrange": {
        "Server": {
            "UseIPv6Network": false
        }
    }
}
```

## Lagrange.Server.GetOptimumServer

- 类型: `boolean`
- 默认值: `true`

是否探测最佳服务器 IP

```json5
{
    "Lagrange": {
        "Server": {
            "GetOptimumServer": true
        }
    }
}
```

## Lagrange.QrCode.Compatible

- 类型: `boolean`
- 默认值: `false`

展示 QrCode 的时候是否使用纯 ASCII 字符\
这会降低 QrCode 的可识别率

```json5
{
    "Lagrange": {
        "QrCode": {
            "Compatible": true
        }
    }
}
```