#!/usr/bin/env node

/**
 * Build Registry Script
 * 
 * Generates registry JSON files from ui-web and ui-native packages.
 * Usage: node scripts/build-registry.js [web|native|all]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '../../..');
const OUTPUT_DIR = path.resolve(__dirname, '../public');

const PLATFORMS = {
  web: {
    packagePath: path.join(ROOT_DIR, 'packages/ui-web'),
    registryName: 'Tufaha UI Web Registry',
    homepage: 'https://ui.tufaha.org/web/registry.json',
    prefix: '@tufaha',
  },
  native: {
    packagePath: path.join(ROOT_DIR, 'packages/ui-native'),
    registryName: 'Tufaha UI Native Registry',
    homepage: 'https://ui.tufaha.org/native/registry.json',
    prefix: '@tufaha-rn',
  },
};

/**
 * Read component source file and extract metadata
 */
function readComponentSource(componentPath) {
  const content = fs.readFileSync(componentPath, 'utf-8');
  return content;
}

/**
 * Extract dependencies from component source
 */
function extractDependencies(source, platform) {
  const deps = new Set();
  
  // Common patterns for imports
  const importPatterns = [
    /@radix-ui\/[\w-]+/g,
    /class-variance-authority/g,
    /@rn-primitives\/[\w-]+/g,
    /lucide-react/g,
    /lucide-react-native/g,
  ];
  
  for (const pattern of importPatterns) {
    const matches = source.match(pattern);
    if (matches) {
      matches.forEach(m => deps.add(m));
    }
  }
  
  return Array.from(deps);
}

/**
 * Build registry for a specific platform
 */
function buildRegistry(platform) {
  const config = PLATFORMS[platform];
  if (!config) {
    console.error(`Unknown platform: ${platform}`);
    process.exit(1);
  }

  console.log(`Building ${platform} registry...`);

  const componentsDir = path.join(config.packagePath, 'src/components');
  
  if (!fs.existsSync(componentsDir)) {
    console.error(`Components directory not found: ${componentsDir}`);
    process.exit(1);
  }

  const componentFolders = fs.readdirSync(componentsDir, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name);

  const items = [];
  const componentFiles = {};

  for (const componentName of componentFolders) {
    const componentDir = path.join(componentsDir, componentName);
    const componentFile = path.join(componentDir, `${componentName}.tsx`);
    
    if (!fs.existsSync(componentFile)) {
      console.warn(`  Skipping ${componentName}: no ${componentName}.tsx found`);
      continue;
    }

    const source = readComponentSource(componentFile);
    const dependencies = extractDependencies(source, platform);
    
    // Determine registry dependencies (other components this depends on)
    const registryDeps = [];
    for (const otherComponent of componentFolders) {
      if (otherComponent !== componentName) {
        // Check if this component imports the other
        const importPattern = new RegExp(`from\\s+['"]\\.\\.\/${otherComponent}`, 'g');
        const relativePattern = new RegExp(`from\\s+['"]@tufaha\\/ui-${platform === 'web' ? 'web' : 'native'}\\/.*${otherComponent}`, 'g');
        if (importPattern.test(source) || relativePattern.test(source)) {
          registryDeps.push(otherComponent);
        }
      }
    }

    // Create registry item
    const item = {
      name: componentName,
      type: 'registry:ui',
      title: componentName.charAt(0).toUpperCase() + componentName.slice(1),
      description: `A ${platform === 'web' ? 'web' : 'React Native'} ${componentName} component`,
      dependencies,
      registryDependencies: registryDeps,
      files: [
        {
          path: `components/ui/${componentName}.tsx`,
          type: 'registry:ui',
          target: `components/ui/${componentName}.tsx`,
        },
      ],
    };

    items.push(item);

    // Store component file content for individual JSON files
    componentFiles[componentName] = {
      ...item,
      files: [
        {
          path: `components/ui/${componentName}.tsx`,
          type: 'registry:ui',
          target: `components/ui/${componentName}.tsx`,
          content: source,
        },
      ],
    };

    console.log(`  ✓ ${componentName}`);
  }

  // Create output directories
  const platformOutputDir = path.join(OUTPUT_DIR, platform);
  const registryOutputDir = path.join(platformOutputDir, 'r');
  
  fs.mkdirSync(registryOutputDir, { recursive: true });

  // Write main registry.json
  const registry = {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: config.registryName,
    homepage: config.homepage,
    items,
  };

  fs.writeFileSync(
    path.join(platformOutputDir, 'registry.json'),
    JSON.stringify(registry, null, 2)
  );
  console.log(`  ✓ registry.json`);

  // Write individual component JSON files
  for (const [name, component] of Object.entries(componentFiles)) {
    fs.writeFileSync(
      path.join(registryOutputDir, `${name}.json`),
      JSON.stringify(component, null, 2)
    );
  }
  console.log(`  ✓ ${Object.keys(componentFiles).length} component files`);

  console.log(`✓ ${platform} registry built successfully\n`);
}

// Main execution
const args = process.argv.slice(2);
const platform = args[0] || 'all';

if (platform === 'all') {
  buildRegistry('web');
  buildRegistry('native');
} else {
  buildRegistry(platform);
}

console.log('Registry build complete!');
