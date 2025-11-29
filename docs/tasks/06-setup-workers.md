# Task: Setup Cloudflare Workers

## Status
- [ ] Create Shadcn Registry Worker <!-- id: 0 -->
- [ ] Create React Native Registry Worker <!-- id: 1 -->

## Details

### 8.1 Create Shadcn Registry Worker
```bash
mkdir -p workers/shadcn-registry
cd workers/shadcn-registry
pnpm init
pnpm add -D wrangler
```

Create `workers/shadcn-registry/wrangler.toml`:
```toml
name = "shadcn-registry"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[site]
bucket = "../../public/r"

[[routes]]
pattern = "shadcn-registry.your-domain.workers.dev/*"
```

Create `workers/shadcn-registry/src/index.ts`:
```typescript
export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // CORS headers for public access
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    // Handle OPTIONS for CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders,
      });
    }

    // Only allow GET requests
    if (request.method !== 'GET') {
      return new Response('Method not allowed', { 
        status: 405,
        headers: corsHeaders,
      });
    }

    try {
      // Serve registry items from /r/{name}.json
      // Example: /r/button.json
      const assetUrl = new URL(url.pathname, url.origin);
      
      // Fetch from static assets
      const response = await env.ASSETS.fetch(assetUrl);
      
      if (!response.ok) {
        return new Response(
          JSON.stringify({ error: 'Component not found' }), 
          { 
            status: 404,
            headers: corsHeaders,
          }
        );
      }

      // Return the JSON with CORS headers
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: corsHeaders,
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Internal server error' }), 
        { 
          status: 500,
          headers: corsHeaders,
        }
      );
    }
  },
};
```

Update `workers/shadcn-registry/package.json`:
```json
{
  "name": "shadcn-registry",
  "version": "1.0.0",
  "scripts": {
    "dev": "wrangler dev",
    "deploy": "wrangler deploy"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20231218.0",
    "wrangler": "^3.22.1"
  }
}
```

### 8.2 Create React Native Registry Worker
```bash
mkdir -p workers/rn-registry
cd workers/rn-registry
pnpm init
pnpm add -D wrangler
```

Create `workers/rn-registry/wrangler.toml`:
```toml
name = "rn-registry"
main = "src/index.ts"
compatibility_date = "2024-01-01"

[site]
bucket = "../../public/rn"

[[routes]]
pattern = "rn-registry.your-domain.workers.dev/*"
```

Create `workers/rn-registry/src/index.ts`:
```typescript
export interface Env {
  ASSETS: Fetcher;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // CORS headers for public access
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Content-Type': 'application/json',
    };

    // Handle OPTIONS for CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: corsHeaders,
      });
    }

    // Only allow GET requests
    if (request.method !== 'GET') {
      return new Response('Method not allowed', { 
        status: 405,
        headers: corsHeaders,
      });
    }

    try {
      // Serve registry items from /rn/{name}.json
      const assetUrl = new URL(url.pathname, url.origin);
      
      // Fetch from static assets
      const response = await env.ASSETS.fetch(assetUrl);
      
      if (!response.ok) {
        return new Response(
          JSON.stringify({ error: 'Component not found' }), 
          { 
            status: 404,
            headers: corsHeaders,
          }
        );
      }

      // Return the JSON with CORS headers
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        headers: corsHeaders,
      });
    } catch (error) {
      return new Response(
        JSON.stringify({ error: 'Internal server error' }), 
        { 
          status: 500,
          headers: corsHeaders,
        }
      );
    }
  },
};
```

Update `workers/rn-registry/package.json`:
```json
{
  "name": "rn-registry",
  "version": "1.0.0",
  "scripts": {
    "dev": "wrangler dev",
    "deploy": "wrangler deploy"
  },
  "devDependencies": {
    "@cloudflare/workers-types": "^4.20231218.0",
    "wrangler": "^3.22.1"
  }
}
```
