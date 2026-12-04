# Proyecto de Sistemas Expertos

Este es un proyecto para la materia de sistemas expertos, el mismo
consiste en un representacion de un red bayesiana con otras funcionalidades
que tendra cuando se finalize el proyecto

## Funcionamiento

### Live

Si quieres puedes ver el funcionamiento de app ingresando en esta [url](https://bayesianas.mauriballes.com)
(tambien disponible en [bayesianas-expertos.pages.dev](https://bayesianas-expertos.pages.dev)).

### Requisitos

- `node` 26.14.0 (LTS), fijado en `.nvmrc`, `.node-version` y en `engines` de `package.json`.
  Con `nvm` basta ejecutar `nvm use` dentro de la carpeta del proyecto.
- `npm` (incluido con `node`).

### Local

Una vez hayas clonado el repositorio, dentro de la carpeta del proyecto debes
ejecutar los siguientes comandos:

`npm ci && npm run build`

`npm run build` ejecuta `build.js`, que copia las librerias del navegador desde
`node_modules` a `src/vendor/` (carpeta ignorada por git).

Para hacer correr el proyecto se debe ejecutar el siguiente comando:

`npm start`

Luego ir a la ruta localhost:3000 y podras ver el proyecto. El puerto se puede
cambiar con la variable de entorno `PORT`.

### Dependencias

Las librerias se instalan con `npm` (el proyecto ya no usa Bower):

- [AngularJS](https://angularjs.org) y `angular-route` 1.8.3
- [vis-network](https://visjs.github.io/vis-network/) 10 (version `standalone`, que incluye sus estilos)
- [Materialize](https://materializecss.com) (`materialize-css` 1.0.0, sin jQuery)
- [Express](https://expressjs.com) 5 y `serve-static` 2 para el servidor local (`index.js`)

### Deploy

El sitio se despliega en Cloudflare Pages en cada push a `main`, con el comando
de build `npm run build` y la carpeta `src` como salida.

Tambien se puede construir una imagen de Docker (Node 26 para el build y
nginx 1.30 para servir `src/`):

```
docker build -t bayesianas .
docker run -p 8080:80 bayesianas
```

Luego ir a la ruta localhost:8080.

## Licencia

```
MIT License

Copyright (c) 2017 - 2020 Mauricio Ballesteros Valladares

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
