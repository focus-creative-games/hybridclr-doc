---
title: ProfilerApi
---

# ProfilerApi

适用于社区版 `com.code-philosophy.hybridclr` 10.0.0（`b3221f1`）及配套运行时。运行时类型位于 `HybridCLR` 命名空间（`HybridCLR.Runtime` 程序集）。

用 `ProfilerApi` 观察 HybridCLR 的元数据、解释方法和翻译耗时。进程总内存和 PSS 需用 Unity 内存工具或平台工具另行采集。是否可用由构建运行时时的 `HYBRIDCLR_INTERNAL_PROFILER` 决定，采样前先在目标 IL2CPP Player 调用 `IsSupported()`。

## 静态方法

| 签名 | 行为 |
| --- | --- |
| `bool IsSupported()` | 运行时是否启用了 profiler。Editor 返回 `false` |
| `void ResetAll()` | 清零 Profiler 的统计记录。建议在单独的测试阶段调用 |
| `int GetCounterCount()` | 返回快照计数器数。Editor 返回 0 |
| `ProfilerCounterValue[] CaptureSnapshot(bool scanLive)` | 返回结构化快照。传 `true` 时重新扫描存活解释方法。Editor 返回空数组 |
| `string CaptureSnapshotJson(bool scanLive)` | 返回 JSON 快照。Editor 返回 `{}` |
| `long GetCounter(ProfilerCounterId id)` | 读取主值。未知或未启用的计数项可能返回 0 |
| `long GetCounterAux(ProfilerCounterId id)` | 读取辅助值。例如计时项的单次最大耗时，单位为纳秒 |
| `long GetTimingExclusive(ProfilerCounterId id)` | 读取计时项扣除嵌套计时后的累计纳秒 |
| `long GetImiLiveSlabBytes()` | 当前存活解释方法 slab 字节数 |
| `long GetPeImageBytes()` | 当前 PE 镜像字节数 |
| `string FormatSummary(bool scanLive = false)` | 返回简要诊断字符串。未启用时返回提示 |

## 读取快照

`ProfilerCounterValue` 包含 `ushort Id`、`byte Domain`、`byte Kind`、`long Value` 和 `long Aux`。用 `ProfilerDomain` 识别分组，用 `ProfilerCounterKind` 解释度量。`Gauge` 是当前值，`MonotonicBytes` 和 `MonotonicCount` 分别是累计字节和次数，`TimingNs` 是累计纳秒，`TimingCount` 是样本数。按 `ProfilerCounterId` 查找条目，解析 JSON 时允许出现 C# 枚举未命名的运行时计数器。

| 计数器 | 适合比较的值 |
| --- | --- |
| `PeImageBytes`, `ImageCount` | PE 镜像字节数与镜像数量 |
| `LoadImageTimeNs`, `LoadImageCount` | 镜像加载的累计纳秒和样本数 |
| `ImiLiveCount`, `ImiLiveCodeBytes`, `ImiLiveSlabBytes` | 存活解释方法数、指令字节数和 slab 字节数 |
| `TransformTimeNs`, `TransformCount` | 解释方法翻译的累计纳秒和样本数 |
| `MachineStateBytes`, `LocallocBytes` | 解释器机器状态与 localloc 占用字节数 |

使用实时扫描时，从返回的快照读取扫描值。之后单独调用 getter 读到的是当前计数值。比较检查点时应保持采样方式一致。C# 包中保留了 `HotfixCount`、`HotfixInvalidateMethods` 等枚举成员，配套社区版运行时未注册这些计数项。以快照实际返回的计数项为准。采样步骤见[内存与 GC](../guide/performance/memory.md)。
