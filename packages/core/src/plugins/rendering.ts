import { Plugin } from 'prosemirror-state'

import { getSafeSelection } from '../commands/set-safe-selection'
import { createListNodeView } from '../node-view'

/**
 * Handle the list node rendering.
 *
 * @public
 *
 * @group Plugins
 */
export function createListRenderingPlugin(): Plugin {
  return new Plugin({
    props: {
      nodeViews: {
        list: createListNodeView,
      },
      adjustSelectionFromDOM: (_view, selection) => getSafeSelection(selection),
    },
  })
}
