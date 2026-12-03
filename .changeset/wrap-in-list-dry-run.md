---
'prosemirror-flat-list': patch
---

Make `createWrapInListCommand` and `createToggleListCommand` much cheaper when they are called without `dispatch` (for example, to check whether a toolbar button should be enabled). They no longer build the whole transaction just to return `true`, which used to cost time proportional to the document size.
