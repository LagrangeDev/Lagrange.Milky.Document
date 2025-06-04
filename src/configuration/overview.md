# 配置

配置文件总是从当前工作目录的 `./appsettings.jsonc` 解析

其是一个 **JSON5** 文件, 支持注释和尾随逗号

```json5
{
    "$schema": "https://raw.githubusercontent.com/LagrangeDev/LagrangeV2/refs/heads/main/Lagrange.Milky/Resources/appsettings_schema.json",
    "Logging": {
        // ...
        // 日志相关配置
    },
    "Core": {
        // ...
        // Lagrange.Core 相关配置
    },
    "Milky": {
        // ...
        // Milky 相关配置
    },
}
```
