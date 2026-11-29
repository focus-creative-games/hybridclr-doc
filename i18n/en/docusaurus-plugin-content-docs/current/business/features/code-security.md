---
title: 'Code security'
description: 'Existing code protection and planned code security for the Plus editions.'
---

# Code security

Pro, HotReload, and Ultimate use the [previous code protection implementation](./basicencryption.md). Code security is **pending implementation** in Pro Plus, HotReload Plus, and Ultimate Plus. The sections below describe the planned features.

## Enhanced Obfuz

The enhanced Obfuz integration would obfuscate managed code to make the business logic in hot-update assemblies harder to reconstruct. Combine code obfuscation with the protections below to customize assembly metadata and instruction encoding.

## Custom DLL structures

The Plus editions plan to support customizing and randomizing the metadata structures in hot-update DLLs.

- **Streams**. The organization and layout of metadata streams.
- **Tables**. The structure of metadata tables for types, methods, and fields.
- **Blobs**. The organization of binary metadata such as method signatures.

The build would generate DLLs in the custom format, and the runtime would parse them using the matching configuration.

## Custom interpreter instruction set

The Plus editions also plan to support randomization of the interpreter's IR instruction encoding. This protects the instruction representation used during interpretation and can be combined with DLL metadata protection. The build and runtime would use matching instruction-set configurations.
