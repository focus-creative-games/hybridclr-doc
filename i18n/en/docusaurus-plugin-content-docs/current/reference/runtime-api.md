---
title: RuntimeApi and RuntimeOptionId
---

# RuntimeApi and RuntimeOptionId

Community Edition `com.code-philosophy.hybridclr` 10.0.0 (`b3221f1`), with the matching runtime. Runtime types are in `HybridCLR` (`HybridCLR.Runtime`).

## Supplemental metadata and prewarming

| Static method | Behavior |
| --- | --- |
| `LoadImageErrorCode LoadMetadataForAOTAssembly(byte[] dllBytes, HomologousImageMode mode)` | Loads supplemental AOT metadata. Check the enum result against `LoadImageErrorCode.OK`. Editor returns `OK` without loading |
| `bool PreJitMethod(MethodInfo method)` | Prepares the specified interpreted method if eligible. Editor returns `false` |
| `bool PreJitClass(Type type)` | Processes the type for prewarming. `true` does not guarantee that every method was eligible. Check critical methods individually. Editor returns `false` |

See [AOT generics and supplemental metadata](../guide/build/aotgeneric.md) for timing and image modes.

## RuntimeOptionId

`int GetRuntimeOption(RuntimeOptionId optionId)` reads an option. `void SetRuntimeOption(RuntimeOptionId optionId, int value)` writes it. The defaults below are from the matching Community runtime.

| ID | Enum member | Meaning and unit | Default |
| ---: | --- | --- | ---: |
| 1 | `InterpreterObjectStackSizeMain` | Object stack, main-thread initial capacity (slots) | 131,072 |
| 2 | `InterpreterObjectStackSizeWorker` | Object stack, worker-thread initial capacity (slots) | 131,072 |
| 3 | `InterpreterObjectStackMax` | Object stack, maximum capacity (slots) | 131,072 |
| 4 | `InterpreterFrameStackSizeMain` | Frame stack, main-thread initial capacity (interpreter frames) | 2,048 |
| 5 | `InterpreterFrameStackSizeWorker` | Frame stack, worker-thread initial capacity (interpreter frames) | 2,048 |
| 6 | `InterpreterFrameStackMax` | Frame stack, maximum capacity (interpreter frames) | 2,048 |
| 7 | `InterpreterExceptionFlowSizeMain` | Exception-flow stack, main-thread initial capacity (records) | 512 |
| 8 | `InterpreterExceptionFlowSizeWorker` | Exception-flow stack, worker-thread initial capacity (records) | 512 |
| 9 | `InterpreterExceptionFlowMax` | Exception-flow stack, maximum capacity (records) | 512 |

The Player rejects unknown IDs, nonpositive capacities, and initial sizes larger than their maximum with `ArgumentException`. A maximum must be at least as large as both initial sizes. Raise the maximum before raising an initial size beyond the old limit. Reduce both initial sizes as needed before lowering the maximum. Set initial sizes from AOT startup code before the corresponding threads initialize their interpreter stacks. The Editor stores values in a dictionary, returns 0 for unset options, and does not perform Player validation.

## Stack accessors

The typed accessors forward to the corresponding options above.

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

## Migrating from 9.x

- The legacy `GetInterpreterThreadObjectStackSize()` and `GetInterpreterThreadFrameStackSize()` return the main-thread initial size. `SetInterpreterThreadObjectStackSize(int size)` and `SetInterpreterThreadFrameStackSize(int size)` set both initial sizes and raise the maximum if needed.
- The old enum members `InterpreterThreadObjectStackSize`, `InterpreterThreadFrameStackSize`, and `ThreadExceptionFlowSize` have been replaced by separate main, worker, and maximum options for each stack. `MaxMethodBodyCacheSize`, `MaxMethodInlineDepth`, and `MaxInlineableMethodBodySize` are absent from the Community 10.x enum.
- Migrate stored numeric IDs explicitly. For example, ID 2 used to mean thread frame stack size and now means worker-thread object stack size. Use the new enum names in application code.

For example, configure a separate worker-thread object stack. The capacities illustrate the API and should be measured against the project's needs.

```csharp
using HybridCLR;

// Call from an AOT startup path before worker threads run interpreted code.
RuntimeApi.SetRuntimeOption(RuntimeOptionId.InterpreterObjectStackMax, 192 * 1024);
RuntimeApi.SetRuntimeOption(RuntimeOptionId.InterpreterObjectStackSizeWorker, 64 * 1024);
```
