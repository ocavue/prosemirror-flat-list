---
'prosemirror-flat-list': patch
---

Add `normalizeTaskListElements`. It moves the checkbox of every task list item into the first paragraph or heading of the item, so that tools like `rehype-remark` can read the copied HTML as a task list.
