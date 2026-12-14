---
title: RuntimeApi 与 RuntimeOptionId
---

# RuntimeApi 与 RuntimeOptionId

适用于社区版 `com.code-philosophy.hybridclr` 10.0.0（`b3221f1`）及配套运行时。运行时类型位于 `HybridCLR` 命名空间（`HybridCLR.Runtime` 程序集）。

## 补充元数据与预热

| 静态方法 | 行为 |
| --- | --- |
| `LoadImageErrorCode LoadMetadataForAOTAssembly(byte[] dllBytes, HomologousImageMode mode)` | 加载 AOT 补充元数据。将枚举返回值与 `LoadImageErrorCode.OK` 比较。Editor 直接返回 `OK` |
| `bool PreJitMethod(MethodInfo method)` | 为符合条件的解释方法准备执行数据。Editor 返回 `false` |
| `bool PreJitClass(Type type)` | 尝试预热指定类型。返回 `true` 表示该类型已处理，关键方法可单独检查。Editor 返回 `false` |

加载时机及元数据模式参见 [AOT 泛型与补充元数据](../guide/build/aotgeneric.md)。

## RuntimeOptionId

用 `int GetRuntimeOption(RuntimeOptionId optionId)` 读取选项，用 `void SetRuntimeOption(RuntimeOptionId optionId, int value)` 写入。下表默认值取自配套社区版运行时。

| ID | 枚举 | 含义及单位 | 默认值 |
| ---: | --- | --- | ---: |
| 1 | `InterpreterObjectStackSizeMain` | 对象栈主线程初始容量（槽位） | 131,072 |
| 2 | `InterpreterObjectStackSizeWorker` | 对象栈工作线程初始容量（槽位） | 131,072 |
| 3 | `InterpreterObjectStackMax` | 对象栈上限（槽位） | 131,072 |
| 4 | `InterpreterFrameStackSizeMain` | 帧栈主线程初始容量（解释帧） | 2,048 |
| 5 | `InterpreterFrameStackSizeWorker` | 帧栈工作线程初始容量（解释帧） | 2,048 |
| 6 | `InterpreterFrameStackMax` | 帧栈上限（解释帧） | 2,048 |
| 7 | `InterpreterExceptionFlowSizeMain` | 异常流程栈主线程初始容量（记录） | 512 |
| 8 | `InterpreterExceptionFlowSizeWorker` | 异常流程栈工作线程初始容量（记录） | 512 |
| 9 | `InterpreterExceptionFlowMax` | 异常流程栈上限（记录） | 512 |

Player 遇到未知 ID、非正数容量、初始容量超过上限或上限小于任一初始容量时会抛出 `ArgumentException`。增加初始容量且会超过现有上限时，先提高上限。降低上限时，按需先降低两个初始容量。在相关线程初始化解释器栈之前，从主包的 AOT 启动代码设置初始容量。Editor 把选项存入内存字典，未设置时返回 0，校验以 Player 为准。

## 解释栈读写接口

以下 getter 与 setter 对应上表的同名选项。

| Getter | Setter |
| --- | --- |
| `int GetInterpreterObjectStackSizeMain()` | `void SetInterpreterObjectStackSizeMain(int size)` |
| `int GetInterpreterObjectStackSizeWorker()` | `void SetInterpreterObjectStackSizeWorker(int size)` |
| `int GetInterpreterObjectStackMax()` | `void SetInterpreterObjectStackMax(int size)` |
| `int GetInterpreterFrameStackSizeMain()` | `void SetInterpreterFrameStackSizeMain(int size)` |
| `int GetInterpreterFrameStackSizeWorker()` | `void SetInterpreterFrameStackSizeWorker(int size)` |
| `int GetInterpreterFrameStackMax()` | `void SetInterpreterFrameStackMax(int size)` |
| `int GetInterpreterExceptionFlowSizeMain()` | `void SetInterpreterExceptionFlowSizeMain(int size)` |
| `int GetInterpreterExceptionFlowSizeWorker()` | `void SetInterpreterExceptionFlowSizeWorker(int size)` |
| `int GetInterpreterExceptionFlowMax()` | `void SetInterpreterExceptionFlowMax(int size)` |

## 从 9.x 迁移

- 旧版 `GetInterpreterThreadObjectStackSize()` 和 `GetInterpreterThreadFrameStackSize()` 读取主线程初始容量。`SetInterpreterThreadObjectStackSize(int size)` 和 `SetInterpreterThreadFrameStackSize(int size)` 同时写入主线程和工作线程的初始容量，必要时会先提高上限。
- 旧枚举 `InterpreterThreadObjectStackSize`、`InterpreterThreadFrameStackSize` 和 `ThreadExceptionFlowSize` 改为主线程初始容量、工作线程初始容量和上限三项。社区版 10.x 枚举已移除 `MaxMethodBodyCacheSize`、`MaxMethodInlineDepth` 和 `MaxInlineableMethodBodySize`。
- 检查项目中持久化的数字 ID。例如，ID 2 在 9.x 表示线程帧栈容量，在 10.x 表示工作线程对象栈初始容量。业务代码应使用新版枚举名称。

下面演示如何独立配置工作线程对象栈。示例容量用于说明接口，实际值应按项目测量结果选择。

```csharp
using HybridCLR;

// Call from an AOT startup path before worker threads run interpreted code.
RuntimeApi.SetRuntimeOption(RuntimeOptionId.InterpreterObjectStackMax, 192 * 1024);
RuntimeApi.SetRuntimeOption(RuntimeOptionId.InterpreterObjectStackSizeWorker, 64 * 1024);
```
