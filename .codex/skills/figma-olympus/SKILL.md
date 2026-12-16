---
name: figma-olympus
description: Create or update an Olympus prototype design in Figma using the existing Olympus design system.
---

Use this when a user asks to send, create, or update an Olympus screen or design in Figma. Follow the available Figma workflow for the requested output and tools.

Identify the destination and the relevant Olympus Figma source from the user's request or project configuration, including `FIGMA_FILE_URL` and `FIGMA_DS_URL` where available. Inspect the source design or code and the destination's existing structure. Preserve the selected shell family and existing content outside the requested scope.

Before constructing the design, identify its component and token needs. Find corresponding Olympus Figma assets using available library search, component mappings, and existing instances or source designs. Inspect the matched variants and properties. Assemble the result with linked Olympus component instances and applicable variables and styles; use existing shell or composition instances where they fit. Keep instances linked and configure their public properties. Use ordinary frames for layout and feature-specific content that has no corresponding design-system component.

If an asset cannot be found or used, investigate other supported sources or variants before treating it as a gap. Do not silently redraw an existing Olympus component or substitute an unrelated library. Complete independent sections where feasible, and report the missing asset or access and the affected result. Honor any explicit user choice of another approach.

Check the resulting design against the source and inspect its component instances and bindings. Report the Figma destination, meaningful gaps, and any checks that could not be completed.
