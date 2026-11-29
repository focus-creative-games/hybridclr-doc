---
title: 'Tiered IR and interpreter optimization'
---

# Tiered IR and interpreter optimization

The runtime converts IL into the interpreter’s intermediate representation (IR). Short instructions encode common operations compactly, while long instructions accommodate larger operands or additional information. Tiered optimization can apply deeper passes to hot methods. Measure first-use transformation and execution separately from warmed-up execution, and record the active tier and optimization settings.

[Performance tests](../performance-tests.md)
