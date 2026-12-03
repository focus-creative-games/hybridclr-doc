# MonoBehaviour Support

HybridCLR fully supports the hot update MonoBehaviour and ScriptableObject workflow, that is, you can add a hot update script on the GameObject in the code or mount it directly on the resource.
Hot update script. However, due to the particularity of Unity's resource management mechanism, mounting hot update scripts on resources requires some special processing in the packaging workflow.

## Used through code

`AddComponent<T>()` or `AddComponent(Type type)` is fully supported at all times. Just load the hot update dll into the runtime through Assembly.Load in advance
Just within.

## Mount MonoBehaviour on the resource or create a ScriptableObject type resource

When the Unity resource management system deserializes hot update scripts in resources, it needs to meet the following conditions:

1. The dll where the script is located has been loaded into the runtime
1. It must be a resource packaged using AssetBundle (**addressable and other frameworks that indirectly use ab can also**)
1. The dll where the script is located must be added to the assembly list file generated during packaging. This list file is loaded when Unity starts and is immutable data. The list file names and formats of different versions of Unity are different.

If no processing is done on the packaging process, since the hot update dll has been removed in the `IFilterBuildAssemblies` callback, it will definitely not appear in the assembly list file.
Since condition 3 is not met, the hot update script mounted in the hot update resource cannot be restored, and a `Scripting Missing` error will occur during runtime.

Therefore, we have made special processing in the `Editor/BuildProcessors/PatchScriptingAssemblyList.cs` script, adding the hot update dll to the assembly list file.
You need to add the hot update assembly in the project to the HotUpdateAssemblyDefinitions or HotUpdateAssemblies field in the HybridCLRSettings configuration.

It only restricts hot update resources to be packaged in the form of ab package, and there is no limit to the way hot update dll is packaged. You can freely choose the hot update method according to the project requirements**, you can package the dll into ab, or bare data
files, or encrypted compression, etc. As long as it can be guaranteed to use Assembly.Load to load the hot update resource before loading it.

## Control script execution order with DefaultExecutionOrder

Declare `[DefaultExecutionOrder(-100)]` on a hot update `MonoBehaviour` class just as you would on any Unity script. Unity invokes each kind of lifecycle callback in ascending execution order across script types. Scripts without a specified order use `0`. To specify the execution order of a hot update script, declare `[DefaultExecutionOrder]` on its class. Values set for hot update scripts in **Project Settings > Script Execution Order** have no effect. The relative order is unspecified for types with the same value or for multiple instances of the same type. [Unity DefaultExecutionOrder documentation](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/DefaultExecutionOrder.html)

- **`Awake` and `Start`.** To initialize several hot update components in order, attach them to the same prefab ahead of time. Keep their GameObjects active and their components enabled at instantiation. Load the hot update DLL with `Assembly.Load`, load the AssetBundle containing the prefab, and create the components together in a single `Instantiate` call. In the Unity 2021.3 implementation, this path processes `Awake` for the batch in script execution order and registers `Start` in that order. For example, with components listed as `+100`, `0`, and `-100` in the prefab, the expected order is `-100`, `0`, then `+100` for each callback. Keep the components enabled and their GameObjects active throughout initialization.
- **Adding or enabling components individually at runtime.** When you call `AddComponent` repeatedly on an active GameObject, Unity initializes and schedules each component separately. Adding a higher-priority component later cannot reorder an `Awake` that already ran, and `Start` may follow registration order. Use an explicit initialization sequence when components depend on each other and are created or enabled at different times.
- **`Update`.** When the components are active, enabled, and scheduled for `Update` in the same frame, Unity invokes their `Update` callbacks in script execution order. Unity orders each kind of lifecycle callback separately and calls each component's `Start` before its first `Update`. [Unity lifecycle order](https://docs.unity3d.com/2022.3/Documentation/Manual/ExecutionOrder.html) · [Script Execution Order](https://docs.unity3d.com/2022.3/Documentation/Manual/class-MonoManager.html)

## assembly list file

The names and formats of the assembly list files are different in different Unity versions.

- 2019 version. It is a globalgamemanagers file when uncompressed and packaged. When compressed and packaged, it is first saved to the globalgamemanagers file, and then packaged into the data.unity3d file in BundleFile format and other files.
- 2020-2021 version. Saved in the ScriptingAssembles.json file.

## Known issues

### GameObject.GetComponent(string name) interface cannot get component

This is a known bug, which is related to the code implementation of unity. This problem occurs only when the hot update script is mounted on the hot update resource. The hot update script added through AddComponent in the code can be found by this method. If you encounter this problem please use `GameObject.GetComponent<T>()` or `GameObject.GetComponent(typeof(T))` instead

## Others

Do not modify the name of the dll where the script that needs to be linked to the resource is online, because the assembly list file cannot be modified after it is packaged.

It is recommended not to disable TypeTree when typing AB, otherwise the normal AB loading method will fail. (The reason is that for scripts that disable TypeTree, Unity will verify the signature of the script in order to prevent the binary mismatch from causing process crash during the deserialization of MonoBehaviour. The content of the signature is the Hash generated by the script FullName and TypeTree data, but because we The hot update script information does not exist in the packaged installation package, so the verification will definitely fail)

If TypeTree must be disabled, a workaround is to disable the Hash verification of the script. In this case, the user must ensure that the code is consistent with the resource version when packaging, otherwise it may cause Crash, sample code

```csharp
     AssetBundleCreateRequest req = AssetBundle. LoadFromFileAsync(path);
     req.SetEnableCompatibilityChecks(false); // Non-public, needs to be called by reflection
```