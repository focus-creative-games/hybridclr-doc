---
title: 'Manual'
description: 'Professional Edition installation steps, plus entry points for full generic sharing, code hardening, and metadata optimization.'
slug: /business/pro/manual
---

# Manual

## Installation

:::tip

Starting from v8.6.0, the libil2cpp directory has been included in the com.code-philosophy.hybridclr package.

:::

- After extracting `pro-{version}`, place the `com.code-philosophy.hybridclr` folder into your project’s **Packages** directory.
- Open **HybridCLR/Installer**, then click **Install** — this will automatically copy **libil2cpp** from the `Data~/libil2cpp` directory and complete the installation.

![installer](/img/hybridclr/ultimate-installer.jpg)

## Usage

- For enabling full generic sharing, see [Full Generic Sharing](../features/fullgenericsharing.md)
- For code encryption, see [Code Hardening](../features/basicencryption.md)
- For metadata optimization, see [Metadata Optimization](../features/metadataoptimization.md)
- Other usage is exactly the same as the community version