---
title: 'Code security'
description: 'Learn how the HybridCLR commercial products protect code and how Plus protects DLL metadata and interpreter instructions.'
---

# Code security

All six HybridCLR commercial products provide code protection. Pro, HotReload, and Ultimate use the [previous code protection implementation](./basicencryption.md). Pro Plus, HotReload Plus, and Ultimate Plus provide enhanced Obfuz, custom DLL metadata structures, and a customizable interpreter instruction set.

## Enhanced Obfuz

Enhanced Obfuz obfuscates managed code to make the business logic in hot-update assemblies harder to reconstruct. Combine code obfuscation with the protections below to customize assembly metadata and instruction encoding.

## Custom DLL structures

Plus products let you customize and randomize the metadata structures in hot-update DLLs.

- **Streams**. The organization and layout of metadata streams.
- **Tables**. The structure of metadata tables for types, methods, and fields.
- **Blobs**. The organization of binary metadata such as method signatures.

The build generates DLLs in the custom format. The runtime uses a matching configuration to parse them. Verify both the build artifacts and assembly loading on each target platform.

## Custom interpreter instruction set

Plus products support randomization of the interpreter's IR instruction encoding. This protects the instruction representation used during interpretation and can be combined with DLL metadata protection. Use matching instruction-set configurations at build time and runtime, then verify that hot-update assemblies load and execute.
