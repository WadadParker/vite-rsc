// src/entry.browser.tsx
import * as ReactClient from '@vitejs/plugin-rsc/browser'
import * as ReactDOMClient from 'react-dom/client'
import type { ReactNode } from 'react'

async function main() {
  const root: ReactNode = await ReactClient.createFromFetch(
    fetch(window.location.href + '.rsc')
  )
  ReactDOMClient.hydrateRoot(document, root)
}
main()
