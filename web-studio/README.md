# Web Studio · Showroom de sitios de demostración

24 sitios de demostración navegables, con catálogo, vista por dispositivo y editor visual.

## Inventario y ventas (tiendas y catálogos)

Botón **Inventario** en cada tienda o catálogo (ruta `#/admin/<diseño>`).

- Alta, modificación y baja de productos: nombre, precio, categoría, foto, variantes, existencias y mínimo de aviso.
- Cada pedido en línea (tiendas) o venta registrada en mostrador (tiendas y catálogos) descuenta existencias. Una venta se puede anular y las piezas regresan.
- Al llegar a cero aparece el aviso al vendedor, el producto se marca como agotado en la página y no se puede pedir. El botón de WhatsApp prepara el mensaje; alguien debe enviarlo.
- Las consultas por WhatsApp de los catálogos no descuentan nada: la venta se registra en mostrador.
- Las variantes (tallas, colores) comparten las existencias del producto.
- "Restaurar" en el editor regresa productos y existencias al original.

**Límites de la demostración:** el inventario vive en un solo navegador y el panel no pide contraseña. Para un cliente real se necesita servidor, base de datos, usuarios y avisos automáticos.

## Abrirlo sin instalar nada
Haz doble clic en `dist/index.html` (Chrome o Edge). Todo va en ese archivo.

## Desarrollo (Node 20.19 o superior)
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # revisa tipos y genera dist/index.html
```

## Publicarlo en Hostinger
Sube `dist/index.html` a `public_html/` (o a una subcarpeta). No necesita base de datos ni servidor de Node.

## Arquitectura
```
src/
  core/       tipos, registro de plantillas, almacenamiento, validación de JSON, ilustraciones
  site/       bloques comunes: navegación, pie, ubicación, formulario, catálogo, carrito
  templates/  un archivo por diseño (estructura + configuración original)
  showroom/   panel, biblioteca, favoritos, vista previa y editor
```
Cada plantilla es un componente propio más un objeto `SiteConfig`. El editor solo modifica ese objeto,
por eso "Restaurar" siempre puede volver al original.

## Agregar un diseño
1. Copia un archivo de `src/templates/` con otro nombre.
2. Cambia `id`, `order`, `sector`, `group`, `type`, `name`, `style`, la composición de `Page` y los datos.
3. Listo: se registra solo. Cada enlace del menú debe coincidir con un `data-sec` de la página.

## Cómo se guarda la información
- Los cambios se guardan en el navegador (IndexedDB) de **ese equipo**. No se sincronizan entre dispositivos.
- Antes de borrar datos del navegador o cambiar de equipo, exporta el JSON de cada diseño personalizado.
- El JSON se importa en la misma plantilla de la que salió.

## Animación líquida
Cada diseño tiene `liquid: true` en su configuración. Se apaga en el editor, en "Animación líquida".
Se desactiva sola si el equipo pide reducir el movimiento.

## Límites de la demostración
- Pedidos y formularios son simulados: no se envían datos ni se cobra.
- WhatsApp se abre solo cuando escribes un número real; con el número de ejemplo se muestra un aviso.
- Las imágenes son ilustraciones originales. Sube las fotos reales del cliente desde el editor.
- Antes de entregar un sitio a un cliente, sustituye textos, testimonios, cifras y datos de ejemplo.

## Para convertir una demo en el sitio de un cliente
El showroom es una herramienta de venta. El sitio final de cada cliente conviene publicarlo aparte, con su
dominio, SEO, aviso de privacidad y, si vende en línea, una pasarela de pago real.
