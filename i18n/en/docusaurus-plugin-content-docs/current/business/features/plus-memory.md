---
title: 'Plus runtime memory optimization'
---

# Plus runtime memory optimization

Plus reduces memory for interpreter bodies, `InterpMethodInfo` headers, and IL2CPP runtime containers. Unused interpreter code can be reclaimed. Compare memory before and after reclamation with the same workload. Ultimate Plus also avoids interpreter body allocation for methods executed through AOT under DHE. The report samples assembly loading, PreJit, post-GC, and reclamation and records DLL size and bytes saved.

[Memory tests](../memory-tests.md)
