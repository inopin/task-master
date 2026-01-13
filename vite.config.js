export default {
    build: {
        rollupOptions: {
            input: 'src/scripts/index.ts', // Точка входа TypeScript
            output: {
                format: 'es',
                dir: 'dist',
                entryFileNames: 'bundle.js',
            },
        },
    },
}
