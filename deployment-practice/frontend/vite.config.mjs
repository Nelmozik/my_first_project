import { defineConfig, transformWithEsbuild } from 'vite';

export default defineConfig({
    plugins: [{
        name: 'jsx-in-source-js',
        enforce: 'pre',
        transform(code, id) {
            if (id.includes('/src/') && id.endsWith('.js')) {
                return transformWithEsbuild(code, id, { loader: 'jsx' });
            }
        }
    }],
    optimizeDeps: { include: ['react', 'react-dom/client'], noDiscovery: true }
});
