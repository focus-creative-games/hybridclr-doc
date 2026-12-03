---
title: '使用MonoBehaviour'
description: 'HybridCLR完全支持MonoBehaviour工作流，你既可以通过AddComponent的方式在代码里动态挂载热更新脚本，也可以将热更新脚本挂到资源上，再通过加载资源的方式还原脚本。'
slug: /beginner/monobehaviour
---

# 使用MonoBehaviour

HybridCLR完全支持MonoBehaviour工作流，你既可以通过AddComponent的方式在代码里动态挂载热更新脚本，也可以将热更新脚本挂到资源上，再通过加载资源的方式还原脚本。

基于快速上手文档的项目，我们演示如何使用热更新脚本。

## 创建 `Print.cs` 热更新脚本

创建 `Assets/HotUpdate/Print.cs`脚本，代码如下：

```csharp
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class Print : MonoBehaviour
{
    void Start()
    {
        Debug.Log($"[Print] GameObject:{name}");   
    }
}
```

## 代码中调用AddComponent来动态挂载热更新脚本

修改 `Hello.Run`函数，添加动态挂载Print脚本的代码，最终代码如下:

```csharp
    public static void Run()
    {
        Debug.Log("Hello, World");

        GameObject go = new GameObject("Test1");
        go.AddComponent<Print>();
    }
```

## 解决GameObject被裁剪的问题

由于快速上手中完全没有用到GameObject，导致GameObject类型的部分函数在打包时被裁剪。需要执行以下操作，否则运行下一步的热更新代码时会出现`GameObject::.ctor`函数找不到的错误：

- 运行`HybridCLR/Generate/All`命令重新扫描热更新程序集，生成link.xml以保留热更新代码中用到的类型。
- **重新构建一次新包**。

热更新后，屏幕上会新增一行日志 `[Print] GameObject:Test1`。

## 将脚本挂载到热更新资源

由于Unity资源管理系统的限制，热更新脚本所挂载的资源（prefab、scene、ScriptableObject资源）**必须打成assetbundle**，从ab包中实例化资源，才能正确还原脚本。

:::danger
**如果将热更新脚本挂载到Resources等随主包的资源上，会发生scripting missing的错误！**但如果先打成assetbundle包，再放到Resources下，运行时加载该随包assetbundle则没有问题。
:::

由于整个过程涉及到打ab包，比较冗长，这儿不详细说明。请直接体验 hybridclr_trial 项目（[github](https://github.com/focus-creative-games/hybridclr_trial) 或 [gitee](https://gitee.com/focus-creative-games/hybridclr_trial)）。

对于新手来说，你只需要记住：挂载热更新脚本的资源（场景或prefab）必须打包成ab，在实例化资源前先加载热更新dll即可（这个要求是显然的！）。


## 使用 DefaultExecutionOrder 控制脚本执行顺序

热更新 `MonoBehaviour` 可以像普通 Unity 脚本一样，在类上声明 `[DefaultExecutionOrder(-100)]`。Unity 按不同脚本类型的执行顺序值从小到大调用同一种生命周期回调。未指定执行顺序的脚本使用默认顺序 `0`。为热更新脚本指定执行顺序时，必须在脚本类上声明 `[DefaultExecutionOrder]`。在 **Project Settings > Script Execution Order** 中为热更新脚本设置的顺序不会生效。执行顺序值相同的类型，以及同一脚本类型的多个实例，其相对顺序没有保证。[Unity DefaultExecutionOrder 文档](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/DefaultExecutionOrder.html)

- **`Awake` 和 `Start`**。如果多个热更新组件需要按指定顺序初始化，请把它们预先挂在同一个 Prefab 上，保持所属 GameObject 处于激活状态，并让组件在实例化时已启用。先用 `Assembly.Load` 加载热更新 DLL，再加载包含该 Prefab 的 AssetBundle，最后通过一次 `Instantiate` 创建整批组件。以 Unity 2021.3 的实现为例，这条路径会按脚本执行顺序处理该批组件的 `Awake`，并按该顺序注册 `Start`。例如，在 Prefab 上按 `+100`、`0`、`-100` 挂载三个组件，预期它们各自的 `Awake` 和 `Start` 都按 `-100`、`0`、`+100` 执行。初始化期间应避免改变这些组件的启用状态或所属对象的激活状态。
- **运行时逐个添加或启用组件**。在激活的 GameObject 上逐个调用 `AddComponent` 时，组件会分别初始化和进入调度。已经执行的 `Awake` 不会因稍后添加更高优先级的组件而重新排序，`Start` 也可能沿用注册先后。组件在不同时间创建或启用时，应使用显式初始化流程来满足跨组件的初始化依赖。
- **`Update`**。当这些组件都处于激活且启用状态，并在同一帧参与 `Update` 调度时，Unity 会按脚本执行顺序值调用各组件的 `Update`。每种生命周期回调独立排序，组件的 `Start` 会在它首次 `Update` 之前执行。[Unity 生命周期顺序](https://docs.unity3d.com/2022.3/Documentation/Manual/ExecutionOrder.html) · [Script Execution Order](https://docs.unity3d.com/2022.3/Documentation/Manual/class-MonoManager.html)
