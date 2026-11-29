---
title: '内存测试'
---

# 内存测试

**测试平台为 Android ARM64，设备为一加 9R，系统为 Android 14。**

[在 GitHub 查看并复现性能与内存测试](https://github.com/focus-creative-games/business-vs-community)

三款产品加载相同的 37.3 MiB 热更新负载，并完成 2,050 个类的 PreJit。**该负载下，Pro Plus 的进程 PSS 较社区版高约 39%，较 Pro 高约 55%**。

每款产品独立启动。社区版在 T1 加载 AOT 补充元数据，Pro 和 Pro Plus 跳过这一步。T0 至 T4 记录的是 Android 原生堆已分配字节数。

| 指标 | 社区版 | Pro | Pro Plus |
| --- | ---: | ---: | ---: |
| T0 · DLL 已读入缓冲区 | 15.93 MiB | 15.15 MiB | 14.61 MiB |
| T1 · 补充元数据步骤完成 | 17.11 MiB | 15.15 MiB | 14.60 MiB |
| T2 · 程序集加载完成 | 25.49 MiB | 15.28 MiB | 23.03 MiB |
| T3 · PreJit 完成 | 25.85 MiB | 15.58 MiB | 23.26 MiB |
| T4 · 强制 GC 后 | 25.85 MiB | 15.58 MiB | 23.26 MiB |
| Android 原生堆增量（T4 − T0） | 9.92 MiB | 0.44 MiB | 8.64 MiB |

| 指标 | 社区版 | Pro | Pro Plus |
| --- | ---: | ---: | ---: |
| T4 进程 PSS | 470.2 MiB | 420.7 MiB | 651.4 MiB |

另一次冷启动在 T4 快照写入后、进程退出前用 `adb shell dumpsys meminfo` 读取进程 PSS。该值包含 Unity Player 和已加载的测试负载。解释函数体、函数头、IL2CPP 容器与无用函数回收需分别测量。 [Android 内存测量工具](https://developer.android.com/topic/performance/memory/guide/tools-overview)
