---
title: 'Using MonoBehaviour'
description: 'HybridCLR fully supports the MonoBehaviour workflow. You can dynamically attach hot update scripts through AddComponent in code.'
slug: /beginner/monobehaviour
---

# Using MonoBehaviour

HybridCLR fully supports the MonoBehaviour workflow. You can dynamically attach hot update scripts through AddComponent in code, or attach hot update scripts to assets and restore them by loading assets.

Based on the quick start guide project, we demonstrate how to use hot update scripts.

## Create `Print.cs` Hot Update Script

Create the `Assets/HotUpdate/Print.cs` script with the following code:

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

## Dynamically Attach Hot Update Scripts Using AddComponent in Code

Modify the `Hello.Run` function to add code for dynamically attaching the Print script. The final code is as follows:

```csharp
    public static void Run()
    {
        Debug.Log("Hello, World");

        GameObject go = new GameObject("Test1");
        go.AddComponent<Print>();
    }
```

## Resolve GameObject Stripping Issues

Since GameObject is not used at all in the quick start guide, some functions of the GameObject type are stripped during packaging. You need to perform the following operations, otherwise you'll encounter a `GameObject::.ctor` function not found error when running the hot update code:

- Run the `HybridCLR/Generate/All` command to re-scan hot update assemblies and generate link.xml to preserve types used in hot update code.
- **Rebuild the package**.

After hot updating, a new log line `[Print] GameObject:Test1` will appear on the screen.

## Attach Scripts to Hot Update Assets

Due to Unity's resource management system limitations, assets (prefab, scene, ScriptableObject resources) with hot update scripts attached **must be built into assetbundles** and instantiated from ab packages to properly restore scripts.

:::danger
**If hot update scripts are attached to resources that come with the main package like Resources, scripting missing errors will occur!** However, if they are first built into assetbundle packages and then placed in Resources, loading that bundled assetbundle at runtime is fine.
:::

Since the entire process involves building ab packages and is quite lengthy, it won't be detailed here. Please directly experience the hybridclr_trial project ([github](https://github.com/focus-creative-games/hybridclr_trial) or [gitee](https://gitee.com/focus-creative-games/hybridclr_trial)).

For beginners, you just need to remember: resources (scenes or prefabs) with hot update scripts attached must be packaged into ab, and load the hot update dll before instantiating resources (this requirement is obvious!).


## Control script execution order with DefaultExecutionOrder

Declare `[DefaultExecutionOrder(-100)]` on a hot update `MonoBehaviour` class just as you would on any Unity script. Unity invokes each kind of lifecycle callback in ascending execution order across script types. Scripts without a specified order use `0`. To specify the execution order of a hot update script, declare `[DefaultExecutionOrder]` on its class. Values set for hot update scripts in **Project Settings > Script Execution Order** have no effect. The relative order is unspecified for types with the same value or for multiple instances of the same type. [Unity DefaultExecutionOrder documentation](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/DefaultExecutionOrder.html)

- **`Awake` and `Start`.** To initialize several hot update components in order, attach them to the same prefab ahead of time. Keep their GameObjects active and their components enabled at instantiation. Load the hot update DLL with `Assembly.Load`, load the AssetBundle containing the prefab, and create the components together in a single `Instantiate` call. In the Unity 2021.3 implementation, this path processes `Awake` for the batch in script execution order and registers `Start` in that order. For example, with components listed as `+100`, `0`, and `-100` in the prefab, the expected order is `-100`, `0`, then `+100` for each callback. Keep the components enabled and their GameObjects active throughout initialization.
- **Adding or enabling components individually at runtime.** When you call `AddComponent` repeatedly on an active GameObject, Unity initializes and schedules each component separately. Adding a higher-priority component later cannot reorder an `Awake` that already ran, and `Start` may follow registration order. Use an explicit initialization sequence when components depend on each other and are created or enabled at different times.
- **`Update`.** When the components are active, enabled, and scheduled for `Update` in the same frame, Unity invokes their `Update` callbacks in script execution order. Unity orders each kind of lifecycle callback separately and calls each component's `Start` before its first `Update`. [Unity lifecycle order](https://docs.unity3d.com/2022.3/Documentation/Manual/ExecutionOrder.html) · [Script Execution Order](https://docs.unity3d.com/2022.3/Documentation/Manual/class-MonoManager.html)
