import { defineConfig } from "vitepress";

export default defineConfig({
    title: "Lagrange.Milky",
    description: "Lagrange.Milky 使用手册",
    base: "/Lagrange.Milky.Document/",
    cleanUrls: true,
    srcDir: "src",
    themeConfig: {
        nav: [
            {
                text: "快速开始",
                link: "/getting-started/read-milky-document",
            },
            {
                text: "配置",
                link: "/configuration/overview",
            },
        ],
        socialLinks: [
            { icon: "github", link: "https://github.com/LagrangeDev/LagrangeV2/tree/main/Lagrange.Milky" },
        ],
        sidebar: {
            "/getting-started/": [{
                text: "快速开始",
                items: [
                    {
                        text: "阅读 Milky 文档",
                        link: "/getting-started/read-milky-document",
                    },
                    {
                        text: "下载",
                        link: "/getting-started/download",
                    },
                    {
                        text: "运行",
                        link: "/getting-started/run",
                    },
                    {
                        text: "Q&A",
                        link: "/getting-started/qa",
                    },
                ],
            }],
            "/configuration": [{
                text: "配置",
                items: [
                    {
                        text: "概览",
                        link: "/configuration/overview",
                    },
                    {
                        text: "日志相关",
                        link: "/configuration/logger",
                    },
                    {
                        text: "Lagrange.Core 相关",
                        link: "/configuration/lagrange",
                    },
                    {
                        text: "Milky 相关",
                        link: "/configuration/milky",
                    },
                ],
            }]
        },
        outline: {
            level: [2, 4],
            label: "页面导航",
        },
        search: {
            provider: "local",
        },
        externalLinkIcon: true,
    },
});
