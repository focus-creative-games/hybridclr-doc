# Use MonoBehaviour

HybridCLR fully supports the MonoBehaviour workflow. You can not only dynamically mount the hot update script in the code through AddComponent, but also hang the hot update script on the resource, and then restore the script by loading the resource.

Based on the project of the quickstart document, we demonstrate how to use the hot update script.

## Create `Print.cs` hot update script

Create `Assets/HotUpdate/Print.cs` script, the code is as follows:

```csharp
using System. Collections;
using System.Collections.Generic;
using UnityEngine;

public class Print : MonoBehaviour
{
     public int value = 1;

     void Start()
     {
         Debug.Log($"[Print] GameObject:{name} value:{value}");
     }
}
```

## Call AddComponent in the code to dynamically mount the hot update script

Modify the `Hello.Run` function and add the code to dynamically mount the Print script. The final code is as follows:

```csharp
     public static void Run()
     {
         Debug. Log("Hello, World");

         GameObject go = new GameObject("Test1");
         go. AddComponent<Print>();
     }
```

## Solve issue of GameObject being stripped

Since GameObject is not used at all in the quick start, some functions of the GameObject type are stripped when building. The `HybridCLR/Generate/All` command will rescan the hot update assembly and generate link.xml to retain the types used in the hot update code.

Please **rebuild a new package** after running this command, otherwise the error `GameObject::.ctor` function cannot be found will appear when running the next hot update code.

After the hot update, a line of log `[Print] GameObject:Test1 value:1` will be added on the screen.

## Mount the script to the hot update resource

Due to the limitations of the Unity resource management system, the resources (prefab, scene, ScriptableObject resources) mounted by the hot update script must be typed into assetbundle**, and the resources can be instantiated from the ab package to restore the script correctly.

:::danger
If you mount the hot update script to Resources and other resources that come with the main package, a scripting missing error will occur!
:::

Since the whole process involves packing the ab package, it is relatively lengthy, so I won't detail it here. Try the hybridclr_trial project ([github](https://focus-creative-games/hybridclr_trial) or [gitee](https://gitee.com/focus-creative-games/hybridclr_trial)) directly.

For beginners, you just need to remember: the resource (scene or prefab) that mounts the hot update script must be packaged into ab, and the hot update dll can be loaded before instantiating the resource (this requirement is obvious!).

## Control script execution order with DefaultExecutionOrder

Declare `[DefaultExecutionOrder(-100)]` on a hot update `MonoBehaviour` class just as you would on any Unity script. Unity invokes each kind of lifecycle callback in ascending execution order across script types. Scripts without a specified order use `0`. To specify the execution order of a hot update script, declare `[DefaultExecutionOrder]` on its class. Values set for hot update scripts in **Project Settings > Script Execution Order** have no effect. The relative order is unspecified for types with the same value or for multiple instances of the same type. [Unity DefaultExecutionOrder documentation](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/DefaultExecutionOrder.html)

- **`Awake` and `Start`.** To initialize several hot update components in order, attach them to the same prefab ahead of time. Keep their GameObjects active and their components enabled at instantiation. Load the hot update DLL with `Assembly.Load`, load the AssetBundle containing the prefab, and create the components together in a single `Instantiate` call. In the Unity 2021.3 implementation, this path processes `Awake` for the batch in script execution order and registers `Start` in that order. For example, with components listed as `+100`, `0`, and `-100` in the prefab, the expected order is `-100`, `0`, then `+100` for each callback. Keep the components enabled and their GameObjects active throughout initialization.
- **Adding or enabling components individually at runtime.** When you call `AddComponent` repeatedly on an active GameObject, Unity initializes and schedules each component separately. Adding a higher-priority component later cannot reorder an `Awake` that already ran, and `Start` may follow registration order. Use an explicit initialization sequence when components depend on each other and are created or enabled at different times.
- **`Update`.** When the components are active, enabled, and scheduled for `Update` in the same frame, Unity invokes their `Update` callbacks in script execution order. Unity orders each kind of lifecycle callback separately and calls each component's `Start` before its first `Update`. [Unity lifecycle order](https://docs.unity3d.com/2022.3/Documentation/Manual/ExecutionOrder.html) · [Script Execution Order](https://docs.unity3d.com/2022.3/Documentation/Manual/class-MonoManager.html)
