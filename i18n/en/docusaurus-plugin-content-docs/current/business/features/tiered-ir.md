---
title: 'Tiered interpreter optimization'
---

import AndroidPerformanceChart from '@site/src/components/AndroidPerformanceChart';

# Tiered interpreter optimization

Reduces the CPU cost of frequently executed hot-update code, including arithmetic, field access, and frequent calls. Across 76 interpreter cases, Pro Plus ran 2.40× as fast as Community and 1.49× as fast as Pro.

## Where it helps

Start with the workload category that most closely matches your hot paths. Calls, arithmetic, and sorting see different gains, and aggregate speedup varies with the mix.

<AndroidPerformanceChart english={true} />

[Performance comparison](../performance-tests.md)
