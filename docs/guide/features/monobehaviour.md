---
title: 'MonoBehaviour支持'
description: 'HybridCLR完全支持热更新MonoBehaviour和ScriptableObject工作流，即可以在代码里在GameObject上Add热更新脚本或者在资源上直接挂载 热更新脚本。但由于Unity资源管理机制的特殊性，对于资源上挂载热更新脚本，需要打包工作流上作一些特殊处理。'
slug: /basic/monobehaviour
---

# MonoBehaviour支持

HybridCLR完全支持热更新MonoBehaviour和ScriptableObject工作流，即可以在代码里在GameObject上Add热更新脚本或者在资源上直接挂载
热更新脚本。但由于Unity资源管理机制的特殊性，对于资源上挂载热更新脚本，需要打包工作流上作一些特殊处理。

## 通过代码使用

`AddComponent<T>()`或者`AddComponent(Type type)`任何时候都是完美支持的。只需要提前通过Assembly.Load将热更新dll加载到运行时
内即可。

## 在资源上挂载MonoBehaviour或者创建ScriptableObject类型资源

Unity资源管理系统在反序列化资源中的热更新脚本时，需要满足以下条件：

1. 脚本所在的dll已经加载到运行时中
1. 必须是使用AssetBundle打包的资源（**addressable之类间接使用了ab的框架也可以**）
1. 脚本所在的dll必须添加到打包时生成的assembly列表文件。这个列表文件是unity启动时即加载的，不可变数据。不同版本的Unity的列表文件名和格式不相同。

如果未对打包流程作任何处理，由于热更新dll已经在`IFilterBuildAssemblies`回调中被移除，肯定不会出现在assembly列表文件中。
由于不满足条件3，挂载在热更新资源中的热更新脚本无法被还原，运行时会出现 `Scripting Missing`的错误。

因此我们在`Editor/BuildProcessors/PatchScriptingAssemblyList.cs` 脚本中作了特殊处理，把热更新dll加入到assembly列表文件中。
你需要把项目中的热更新assembly添加到`HybridCLRSettings配置的HotUpdateAssemblyDefinitions或HotUpdateAssemblies 字段`中。

只限制了热更新资源以ab包形式打包，热更新dll打包方式没有限制。你可以按照项目需求**自由选择热更新方式**，可以将dll打包到ab中，或者裸数据
文件，或者加密压缩等等。只要能保证在加载热更新资源前使用Assembly.Load将其加载即可。

:::warning
**如果将热更新脚本挂载到Resources等随主包的资源上，会发生scripting missing的错误！**但如果先打成assetbundle包，再放到Resources下，运行时加载该随包assetbundle则没有问题。
:::

## 使用 DefaultExecutionOrder 控制脚本执行顺序

热更新 `MonoBehaviour` 可以像普通 Unity 脚本一样，在类上声明 `[DefaultExecutionOrder(-100)]`。Unity 按不同脚本类型的执行顺序值从小到大调用同一种生命周期回调。未指定执行顺序的脚本使用默认顺序 `0`。为热更新脚本指定执行顺序时，必须在脚本类上声明 `[DefaultExecutionOrder]`。在 **Project Settings > Script Execution Order** 中为热更新脚本设置的顺序不会生效。执行顺序值相同的类型，以及同一脚本类型的多个实例，其相对顺序没有保证。[Unity DefaultExecutionOrder 文档](https://docs.unity3d.com/2022.3/Documentation/ScriptReference/DefaultExecutionOrder.html)

- **`Awake` 和 `Start`**。如果多个热更新组件需要按指定顺序初始化，请把它们预先挂在同一个 Prefab 上，保持所属 GameObject 处于激活状态，并让组件在实例化时已启用。先用 `Assembly.Load` 加载热更新 DLL，再加载包含该 Prefab 的 AssetBundle，最后通过一次 `Instantiate` 创建整批组件。以 Unity 2021.3 的实现为例，这条路径会按脚本执行顺序处理该批组件的 `Awake`，并按该顺序注册 `Start`。例如，在 Prefab 上按 `+100`、`0`、`-100` 挂载三个组件，预期它们各自的 `Awake` 和 `Start` 都按 `-100`、`0`、`+100` 执行。初始化期间应避免改变这些组件的启用状态或所属对象的激活状态。
- **运行时逐个添加或启用组件**。在激活的 GameObject 上逐个调用 `AddComponent` 时，组件会分别初始化和进入调度。已经执行的 `Awake` 不会因稍后添加更高优先级的组件而重新排序，`Start` 也可能沿用注册先后。组件在不同时间创建或启用时，应使用显式初始化流程来满足跨组件的初始化依赖。
- **`Update`**。当这些组件都处于激活且启用状态，并在同一帧参与 `Update` 调度时，Unity 会按脚本执行顺序值调用各组件的 `Update`。每种生命周期回调独立排序，组件的 `Start` 会在它首次 `Update` 之前执行。[Unity 生命周期顺序](https://docs.unity3d.com/2022.3/Documentation/Manual/ExecutionOrder.html) · [Script Execution Order](https://docs.unity3d.com/2022.3/Documentation/Manual/class-MonoManager.html)

## assembly列表文件

当前支持的Unity版本中，assembly列表保存在`ScriptingAssemblies.json`文件中。

## 已知问题

### GameObject.GetComponent(string name) 接口无法获得组件

这是已知bug,跟unity的代码实现有关，只有挂载在热更新资源上热更新脚本才会有这个问题，通过代码中AddComponent添加的热更新脚本是可以用这个方法查找到。如果遇到这个问题请改用 `GameObject.GetComponent<T>()` 或 `GameObject.GetComponent(typeof(T))`

## 其它

需要被挂到资源上的脚本所在dll名称上线后勿修改，因为assembly列表文件打包后无法修改。

建议打AB时不要禁用TypeTree，否则普通的AB加载方式会失败。（原因是对于禁用TypeTree的脚本，Unity为了防止二进制不匹配导致反序列化MonoBehaviour过程中进程Crash，会对脚本的签名进行校验，签名的内容是脚本FullName及TypeTree数据生成的Hash, 但由于我们的热更脚本信息不存在于打包后的安装包中，因此校验必定会失败）

如果必须要禁用TypeTree，一个变通的方法是禁止脚本的Hash校验, 此种情况下用户必须保证打包时代码与资源版本一致，否则可能会导致Crash，示例代码

```csharp
    AssetBundleCreateRequest req = AssetBundle.LoadFromFileAsync(path);
    req.SetEnableCompatibilityChecks(false); // 非public，需要通过反射调用
```
