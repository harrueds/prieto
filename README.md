# Desarmaduría Hermanos Prieto

Sitio web frontend para Desarmaduría Hermanos Prieto, Casablanca, Chile.

## Tecnologías

- HTML5
- CSS3
- JavaScript vanilla (sin frameworks)
- Google Fonts: Oxanium e Inter

## Estructura

```text
desarmaduria-hermanos-prieto/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    └── logo-repuestos-prieto.jpg
```

## Ejecutar localmente

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

También puedes abrir `index.html` directamente en un navegador. Live Server es recomendable durante el desarrollo.

## Configurar WhatsApp

Abre `app.js` y busca el objeto `CONFIG` al comienzo del archivo:

```js
const CONFIG = {
  whatsappNumber: "",
  currency: "CLP"
};
```

Escribe el número oficial en formato internacional, solo con dígitos y sin `+`, espacios ni guiones. Para Chile, el formato móvil suele comenzar con `569`, seguido del número correspondiente.

Ejemplo ficticio de formato: `56912345678`. No publiques ese ejemplo como teléfono de la empresa.

## Agregar productos al catálogo

En `app.js`, busca:

```js
const PRODUCTS = [];
```

Agrega objetos dentro del arreglo. Ejemplo ilustrativo (reemplaza todos los datos por información real antes de publicar):

```js
const PRODUCTS = [
  {
    id: 1,
    name: "Nombre del producto",
    category: "repuestos",
    description: "Descripción y características.",
    price: 150000,
    availability: "Disponible",
    condition: "Usado",
    image: "assets/productos/nombre-imagen.jpg"
  }
];
```

Categorías permitidas:

- `repuestos`
- `vehiculos`
- `camiones`
- `maquinaria`

Disponibilidad sugerida:

- `Disponible`
- `Consultar`
- `Vendido`

Si no tienes un precio confirmado, puedes usar `price: null`; el sitio mostrará "Consultar precio". Los productos marcados como `Vendido` no aparecen en el catálogo público.

Para usar fotografías, crea la carpeta `assets/productos/` y guarda allí las imágenes. Mantén el nombre de archivo y la ruta sincronizados.

## Antes de publicar

Completar y verificar:

- Número oficial de WhatsApp.
- Dirección exacta y horarios de atención, si se desea publicarlos.
- Fotografías y datos reales de los productos.
- Precios y disponibilidad actualizados.
- Detalles de los servicios de reparación y mantenimiento.
- Condiciones de venta, garantías y postventa que la empresa efectivamente ofrece.

## Alcance actual

Esta versión es un sitio estático. El catálogo se modifica manualmente en `app.js`; no hay panel de administración, base de datos, carrito de compras ni procesamiento de pagos. Los enlaces de consulta por producto se habilitan al configurar el número oficial de WhatsApp.

La tipografía Oxanium e Inter se carga desde Google Fonts; si no hay conexión a internet, se usarán fuentes alternativas del sistema.

Puede ver la página en la siguiente dirección: [https://harrueds.github.io/prieto](https://harrueds.github.io/prieto)

Es solamente una maqueta de muestra, no es la página oficial de la empresa. No se garantiza que los datos sean correctos ni que los productos estén disponibles.
