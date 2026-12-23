import * as esbuild from 'esbuild';
const dev = process.argv.includes('--dev');
await esbuild.build({ entryPoints: [dev ? 'src/devmain.js' : 'src/main.js'], bundle: true, format: 'iife', outfile: dev ? 'dev/dev.js' : 'js/app.js', loader: { '.svg': 'text' }, minify: !dev, sourcemap: false, target: 'es2020', legalComments: 'none' });
console.log('built', dev ? 'dev' : 'prod');
