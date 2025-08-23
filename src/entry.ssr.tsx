import * as ReactClient from '@vitejs/plugin-rsc/ssr';
import type { ReactNode } from 'react';
import * as ReactDOMServer from 'react-dom/server.edge' // ✅


export async function handleSsr(rscStream: ReadableStream) {
  // 1. Use the RSC client runtime to deserialize the RSC stream into a React element tree
  const root: ReactNode = await ReactClient.createFromReadableStream(rscStream);
  
  // 2. Inject the client bundle for hydration (a script tag) using the plugin helper

  // @ts-ignore — ignore the untyped import.meta.viteRsc
  const bootstrapScript = await import.meta.viteRsc.loadBootstrapScriptContent('index');
  
  // 3. Render the React element tree to an HTML stream (string) using ReactDOMServer
  const htmlStream = await ReactDOMServer.renderToReadableStream(root, {
    bootstrapScriptContent: bootstrapScript
  });
  return htmlStream;
}
