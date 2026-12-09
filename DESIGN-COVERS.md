# Portadas de proyecto del portafolio

Sistema para las imágenes de cabecera de cada caso. Nació con Design Medicine y VeraVitalize; cualquier proyecto nuevo sigue esta misma receta para que el portafolio se lea como una serie y no como piezas sueltas.

## Regla base

La portada muestra el **sitio real dentro de una ventana de navegador**, sobre un fondo del **color de la propia marca**. Nunca se inventa una paleta: se toma del CSS del cliente.

## Formato

| Dato | Valor |
|---|---|
| Lienzo | 2400 × 1600 px (3:2) |
| Ventana | 1600–1800 px de ancho, centrada |
| Barra del navegador | 46–52 px, tres puntos y la URL real |
| Radio de la ventana | 12–14 px |
| Sombra | difusa bajo el marco, nunca un borde duro |
| Export | PNG para la ficha; WebP ~85 para el sitio |

## Fondo

1. Degradado profundo del color de marca, de claro a casi negro.
2. Dos luces radiales: una cálida arriba a un lado, otra del color de marca en la esquina opuesta.
3. Curvas suaves (contornos tipo batimetría) al 18–20 % de opacidad, como textura, no como dibujo.
4. Opcional: grano fino al 5–7 %.

## Ventana

- Captura **real** del hero, no una reconstrucción.
- Inclinación mínima: `rotateY(-6° a -8°)`, `rotateX(1.5° a 2.5°)`.
- Sin reflejo. La sombra va debajo, amplia y suave.
- Sin texto encima, sin logos añadidos: el sitio habla solo.

## Qué revisar antes de exportar

- La URL de la barra existe y carga.
- El contenido se ve a 400 px de ancho (tamaño de tarjeta).
- Hay aire entre la barra del sitio y el contenido; si no lo hay, se corrige en el proyecto del cliente antes de capturar.
- El archivo pesa menos de 1 MB en WebP.

## Piezas de referencia

- `public/uploads/design-medicine-cover.webp` (verde azulado + ventana).
- `public/uploads/veravitalize-portada.webp` (variante verde + ventana).

Los mockups intermedios y sus fuentes viven en `C:\Users\Alex\empresas\landres\portafolio\`.
