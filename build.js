// Copia los archivos de las librerias del navegador desde node_modules a src/vendor
const fs = require('node:fs');
const path = require('node:path');

const files = {
    'angular/angular.min.js': 'angular.min.js',
    'angular-route/angular-route.min.js': 'angular-route.min.js',
    'materialize-css/dist/css/materialize.min.css': 'materialize.min.css',
    'materialize-css/dist/js/materialize.min.js': 'materialize.min.js',
    'vis-network/standalone/umd/vis-network.min.js': 'vis-network.min.js'
};

const vendor = path.join(__dirname, 'src', 'vendor');
fs.rmSync(vendor, {recursive: true, force: true});
fs.mkdirSync(vendor, {recursive: true});

for (const [from, to] of Object.entries(files)) {
    fs.copyFileSync(require.resolve(from), path.join(vendor, to));
}
