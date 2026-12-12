# prosemirror-flat-list

## 0.7.8

### Patch Changes

- 79a427b: Add `normalizeTaskListElements`.

## 0.7.7

### Patch Changes

- 611fad5: Keep a mouse selection out of collapsed list content.

## 0.7.6

### Patch Changes

- 16cfb7d: Update ProseMirror dependencies.

## 0.7.5

### Patch Changes

- 7f40285: Fix an issue where typing in a long paragraph could turn it into an ordered list. The ordered list input rule now accepts at most 9 digits.
- 53331ee: Improve the performance of `createWrapInListCommand` and `createToggleListCommand` when they are called without `dispatch`.

## 0.7.4

### Patch Changes

- 412555f: The list node view now ignores attribute changes inside the list marker, so they no longer redraw the whole list.

## 0.7.3

### Patch Changes

- f9f89ab: Export the list input rule handler and the built-in rule definitions.

## 0.7.2

### Patch Changes

- 2c48cca: Add a `strict` option to `createIndentListCommand`, `createDedentListCommand` and `createSplitListCommand`, and a `createListKeymap(options)` function that passes it to all three.
  
  A list node whose first child is a list node renders no marker; it only adds one level of indentation. With `strict` on, the commands never leave such a node behind, so a block is never more than one level deeper than the block before it:
  
  - `indentList` returns `false` instead of wrapping a block that has no previous list sibling to move into (for example the first item of a list).
  - `dedentList` lifts the trailing siblings together with the dedented block instead of keeping their depth inside such a node.
  - `splitList` (`Enter` in an empty list node) dedents with the same rule.
  
  The option is off by default, so existing behavior is unchanged.

## 0.7.1

### Patch Changes

- 147f0f3: `protectCollapsed` no longer blocks deletion when the whole document is selected with an `AllSelection`.

## 0.7.0

### Minor Changes

- 4c3e633: Inherit list attributes marked as `splittable` when splitting a list node.

## 0.6.0

### Minor Changes

- b265dd0: `prosemirror-flat-list` is now a pure ESM package.

## 0.5.8

### Patch Changes

- d8b7cef: Parse list checkboxes following a newline.

## 0.5.7

### Patch Changes

- 6a8454a: Include source map files in the bundle package.

## 0.5.6

### Patch Changes

- e66eb78: Release packages with new NPM OpenID Connect (OIDC) authentication. There are no changes to the API.

## 0.5.5

### Patch Changes

- bb20f2f: Update dependencies.

## 0.5.4

### Patch Changes

- e038952: Update ProseMirror dependencies.

## 0.5.3

### Patch Changes

- d544598: Update ProseMirror packages.

## 0.5.2

### Patch Changes

- 6eb51ad: Export type `WrapInListGetAttrs`.

## 0.5.1

### Patch Changes

- 7b8a04d: Move `createSafariInputMethodWorkaroundPlugin` into a separate package `prosemirror-safari-ime-span`.

## 0.5.0

### Minor Changes

- bebbfb4: The second parameter of the `wrappingListInputRule` now should accept an object. Here is an example of how to migrate your existing input rules:

  ```diff
  const myTaskListInputRule = wrappingListInputRule(
    /^\s?\[([\sXx]?)]\s$/,
  - (match) => {
  + ({ match }) => {
      return {
        kind: 'task',
        checked: ['x', 'X'].includes(match[1]),
        collapsed: false,
      }
    },
  )
  ```

## 0.4.6

### Patch Changes

- 6c37fd6: Update `ListAttributes.kind` type to `string`. This will make it easier to extend new kind of list.

## 0.4.5

### Patch Changes

- 7d227f8: Only allow the first ordered list node in the sequence to have a custom counter number.

## 0.4.4

### Patch Changes

- c9e911a: Fix a bug where the ordered list counter number might be incorrectly affected by sub-lists in Chrome.
- ea9b368: Fix some incorrect ordered list counter numbers in Firefox.

## 0.4.3

### Patch Changes

- a94173d: Fix TypeScript declaration `ProsemirrorNode`.

## 0.4.2

### Patch Changes

- b7846a4: Keep the checkbox state when pasting task lists into an empty nested bullet list.

## 0.4.1

### Patch Changes

- 64c656e: Keep the checkbox state when pasting task lists into an empty bullet list.

## 0.4.0

### Minor Changes

- b5f2400: Add two command creators: `createToggleListCommand` and `createUnwrapListCommand`.

## 0.3.15

### Patch Changes

- eacfe4f: Improve the `splitListCommand` for `NodeSelection`. If the current selection is a node selection, and this node is directly inside a parent list node, pressing Enter will create a new list node below.

## 0.3.14

### Patch Changes

- 5a4bcda: Render ordered list counter correctly on Firefox.

## 0.3.13

### Patch Changes

- 9bae343: Prevent iOS from bouncing the text selection around when toggling a list or a task item.

## 0.3.12

### Patch Changes

- 2250b64: Parse TODO copied from Notion

## 0.3.11

### Patch Changes

- 7522b08: Parse checkbox inside a span or label

## 0.3.10

### Patch Changes

- 5632801: Parse invalid nested list html copied from Dropbox Paper

## 0.3.9

### Patch Changes

- 8e939fa: Expand a collapsed list if something is indented into it

## 0.3.8

### Patch Changes

- 0233699: Fix the custom counter for Safari

## 0.3.7

### Patch Changes

- 9e0a758: Fix a runtime crash when clicking the toggle mark in a deep list
- a45842a: Mark `flatListGroup` as an internal API

## 0.3.6

### Patch Changes

- 25ddceb: Fix a bug that causes pasting a deeply nested list will bring too many indentations

## 0.3.5

### Patch Changes

- 747bd73: Fix a bug that causes `wrapInList` to crash when the text cursor is right before an atom block node

## 0.3.4

### Patch Changes

- ca92161: Fix a bug in `dedentCommand` that causes an extra bullet will be added.

## 0.3.3

### Patch Changes

- 3e03b69: Improve parse dom rules for task list.

## 0.3.2

### Patch Changes

- 80e0a19: When the cursor is at the beginning of a checked list node, pressing Enter
  should create a unchecked list node above the cursor.
- ad81337: Fix a bug that causes checked state cannot be parsed.

## 0.3.1

### Patch Changes

- 737299f: If the cursor is inside the second paragraph of a list node, `wrapInList` will convert this paragraph into a list node.

## 0.3.0

### Minor Changes

- fc99feb: Remove the `alwaysTrue` util function.
- fc99feb: Replace `createListInputRules` with `listInputRules`.
- fc99feb: Rename `joinListBackward` to `joinListUp`.

### Patch Changes

- a7c0ad3: Fix a bug that causes a runtime error when dedent blockquote.

## 0.2.1

### Patch Changes

- 9cd4bbd: Adjust the Backspace behavior when there is a collapsed list node before the cursor. Now the current block will join into the first child of the list node.

## 0.2.0

### Minor Changes

- a933aca: Add `createListPlugins` and remove `createListPlugin`. `createListPlugins` will return an array of plugins.

## 0.1.5

### Patch Changes

- 22fd935: When collapsing a list node, make sure that the selection cursor won't stay inside hidden nodes.

## 0.1.4

### Patch Changes

- 92f6d3d: Improve the keybinding for `Enter`.

## 0.1.3

### Patch Changes

- 1e1c5b9: Improve the keybinding for `Backspace`. Add a new command `joinListBackward`.

## 0.1.2

### Patch Changes

- 3df4a31: Add a new plugin `createSafariInputMethodWorkaroundPlugin` as another workaround for the [Safari IME bug](https://github.com/ProseMirror/prosemirror/issues/934)

## 0.1.1

### Patch Changes

- be89e59: Add a workaround for a Safari bug, which causes the list node to be removed when input inside an empty list node with IME.

## 0.1.0

### Minor Changes

- 200ecdb: Release version 0.1.0
