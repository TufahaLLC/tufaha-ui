import { Hono } from 'hono';
import { cors } from 'hono/cors';

// Import registry data (bundled at build time)
import webRegistry from '../public/web/registry.json';
import nativeRegistry from '../public/native/registry.json';

// Import component JSON files
import webButton from '../public/web/r/button.json';
import webCard from '../public/web/r/card.json';
import webInput from '../public/web/r/input.json';
import webText from '../public/web/r/text.json';
import nativeButton from '../public/native/r/button.json';
import nativeCard from '../public/native/r/card.json';
import nativeInput from '../public/native/r/input.json';
import nativeText from '../public/native/r/text.json';

// Component registries for dynamic lookup
const webComponents: Record<string, unknown> = {
  'button.json': webButton,
  'card.json': webCard,
  'input.json': webInput,
  'text.json': webText,
};

const nativeComponents: Record<string, unknown> = {
  'button.json': nativeButton,
  'card.json': nativeCard,
  'input.json': nativeInput,
  'text.json': nativeText,
};

const app = new Hono();

// Enable CORS for registry access from CLI tools
app.use(
  '*',
  cors({
    origin: '*',
    allowMethods: ['GET', 'HEAD', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Accept'],
    exposeHeaders: ['Content-Length', 'Content-Type'],
    maxAge: 86400,
  })
);

// Health check endpoint
app.get('/health', (c) => {
  return c.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// Web Registry Routes
app.get('/web/registry.json', (c) => {
  return c.json(webRegistry);
});

app.get('/web/r/:name{.+\\.json}', (c) => {
  const name = c.req.param('name');
  const component = webComponents[name];

  if (!component) {
    return c.json({ error: 'Component not found', name }, 404);
  }

  return c.json(component);
});

// Native Registry Routes
app.get('/native/registry.json', (c) => {
  return c.json(nativeRegistry);
});

app.get('/native/r/:name{.+\\.json}', (c) => {
  const name = c.req.param('name');
  const component = nativeComponents[name];

  if (!component) {
    return c.json({ error: 'Component not found', name }, 404);
  }

  return c.json(component);
});

// Fallback: return helpful 404 for unmatched routes
// Static assets (web-showcase, storybook, docs) are served automatically
// by Cloudflare Workers assets binding configured in wrangler.toml
app.all('*', (c) => {
  return c.json(
    {
      error: 'Not found',
      path: c.req.path,
      availableRoutes: [
        '/health',
        '/web/registry.json',
        '/web/r/{component}.json',
        '/native/registry.json',
        '/native/r/{component}.json',
      ],
    },
    404
  );
});

export default app;
