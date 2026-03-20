# 运行

::: danger 注意
遇到问题时

1. 查看 [Q&A](./qa) 是否有说明
2. 查看 Github 仓库中的 README.md 以确保没有配置错误
3. 查看 Github 仓库中的 Issue 查看此问题是否因为某种原因未能修复
4. 将配置文件中的 `Logging.LogLevel.Default` 改为 `Trace` 并重启
5. 复现问题
6. 将 <span style="background: linear-gradient(to bottom right, skyblue, pink); color: black; font-weight: 900">Lagrange.Milky Lagrange.Milky Lagrange.Milky</span> 的日志 <span style="background: linear-gradient(to bottom right, skyblue, pink); color: black; font-weight: 900">全部 全部 全部 全部 全部 全部 全部 全部 全部</span> 复制并发送到 Issue 或群里寻求帮助

:::

在终端输入以下命令启动

::: code-group

```bat [Windows]
.\Lagrange.Milky.exe
```

```shell [Linux/MacOS]
# 赋予可执行权限
chmod +x ./Lagrange.Milky
# 运行
./Lagrange.Milky
```

::: info 信息
第一次启动时将会提示 `Please edit the configuration file and press any key to continue starting the application.`\
此时可以根据 [Configuration](../configuration/overview.md) 修改生成的默认配置文件\
请务必参考 [SignApiGuide](https://github.com/LagrangeDev/SignApiGuide) 填写 Signer 的 Token 以及 Login 的 Uin\
然后按任意键继续启动
:::

根据登录方式扫码或进行验证操作, 后续登录将会使用 Keystore 进行快速登录, 无需进行操作

当提示 `Application started. Press Ctrl+C to shut down.` 时启动完成
