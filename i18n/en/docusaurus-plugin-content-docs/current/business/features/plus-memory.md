---
title: 'Interpreter memory and reclamation'
---

import AndroidMemoryChart from '@site/src/components/AndroidMemoryChart';

# Interpreter memory and reclamation

Reduces runtime memory for large hot-update assemblies and supports reclaiming memory from idle interpreted methods, useful when modules alternate between active and idle. In the OnePlus 9R workload, Pro Plus process PSS was 21.1% below Community and 11.7% below Pro. The report includes measured and modeled reclamation results.

## Where it helps

Distinguish memory after assembly load, peak usage during hot execution, and memory after modules become idle. Reclamation gains also depend on the device and other runtime memory, so compare process PSS at equivalent workload transitions.

<AndroidMemoryChart english={true} />

[Memory comparison](../memory-tests.md)
