import {
  type DOMOutputSpec,
  DOMSerializer,
  type Fragment,
  type Node as ProsemirrorNode,
  type Schema,
} from 'prosemirror-model'

import { listToDOM } from '../schema/to-dom'

import { findCheckboxInListItem } from './find-checkbox-in-list-item'

/**
 * A custom DOM serializer class that can serialize flat list nodes into native
 * HTML list elements (i.e. `<ul>` and `<ol>`).
 *
 * @public
 *
 * @group Plugins
 */
export class ListDOMSerializer extends DOMSerializer {
  static override nodesFromSchema(schema: Schema): {
    [node: string]: (node: ProsemirrorNode) => DOMOutputSpec
  } {
    const nodes = super.nodesFromSchema(schema)
    return {
      ...nodes,
      list: (node) => {
        return listToDOM({ node, nativeList: true, getMarkers: () => null })
      },
    }
  }

  static override fromSchema(schema: Schema): ListDOMSerializer {
    return (
      (schema.cached.listDomSerializer as ListDOMSerializer) ||
      (schema.cached.listDomSerializer = new ListDOMSerializer(
        this.nodesFromSchema(schema),
        this.marksFromSchema(schema),
      ))
    )
  }

  override serializeFragment(
    fragment: Fragment,
    options?: { document?: Document },
    target?: HTMLElement | DocumentFragment,
  ): HTMLElement | DocumentFragment {
    const dom = super.serializeFragment(fragment, options, target)
    return joinListElements(dom)
  }
}

/**
 * Merge adjacent <ul> elements or adjacent <ol> elements into a single list element.
 *
 * @public
 */
export function joinListElements<T extends Element | DocumentFragment>(
  parent: T,
): T {
  for (let i = 0; i < parent.childNodes.length; i++) {
    const child = parent.children.item(i)
    if (!child) continue

    if (child.tagName === 'UL' || child.tagName === 'OL') {
      let next: Element | null = null

      while (
        ((next = child.nextElementSibling), next?.tagName === child.tagName)
      ) {
        child.append(...Array.from(next.children))
        next.remove()
      }
    }
    joinListElements(child)
  }
  return parent
}

/**
 * Moves the checkbox of every task list item into the first paragraph or
 * heading of the item, and removes the marker and content wrappers. Tools like
 * `rehype-remark` can then read the output HTML as a task list. Use it on DOM
 * rendered by {@link listToDOM} with `nativeList: true`.
 *
 * @public
 */
export function normalizeTaskListElements<T extends Element | DocumentFragment>(
  parent: T,
): T {
  if (parent.nodeType === 1) {
    normalizeTaskListElement(parent as Element)
  }

  for (const child of parent.children) {
    normalizeTaskListElements(child)
  }

  return parent
}

const TEXT_BLOCK_TAG_NAMES = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6']

function normalizeTaskListElement(element: Element): void {
  if (
    !element.classList.contains('prosemirror-flat-list') ||
    element.getAttribute('data-list-kind') !== 'task' ||
    element.children.length !== 2
  ) {
    return
  }

  const marker = element.children.item(0)
  if (!marker || !marker.classList.contains('list-marker')) {
    return
  }

  const checkbox = findCheckboxInListItem(marker)
  if (!checkbox) {
    return
  }

  const content = element.children.item(1)
  if (!content || !content.classList.contains('list-content')) {
    return
  }

  const textBlock = content.children.item(0)
  if (!textBlock || !TEXT_BLOCK_TAG_NAMES.includes(textBlock.tagName)) {
    return
  }

  element.replaceChildren(...content.children)
  textBlock.prepend(checkbox)
}
