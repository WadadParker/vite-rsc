import * as ReactServer from '@vitejs/plugin-rsc/rsc';
import App from './App.tsx';

// The plugin expects a default export function as the request handler
export default async function handler(request: Request): Promise<Response> {
  // 1. Render the React app to a RSC (Flight) stream
  const rscStream = ReactServer.renderToReadableStream(<App />);
  
  // 2. If the request is for the RSC payload (ends with ".rsc"), return the stream directly
  if (request.url.endsWith('.rsc')) {
    return new Response(rscStream, {
      headers: { 'Content-Type': 'text/x-component; charset=utf-8' }
    });
  }
  
  // 3. Otherwise (initial page load), delegate to the SSR entry to get HTML

  // @ts-ignore — ignore the untyped import.meta.viteRsc
  const ssrModule = await import.meta.viteRsc.loadModule<typeof import('./entry.ssr.tsx')>('ssr', 'index');
  const htmlStream = await ssrModule.handleSsr(rscStream);
  
  // 4. Return the HTML stream as the response
  return new Response(htmlStream, {
    headers: { 'Content-Type': 'text/html' }
  });
}
