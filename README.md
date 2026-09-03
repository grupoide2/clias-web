# clias-web

Sitio informativo público del proyecto **CLIAS** (telemedicina — automuestreo de VPH, Universidad de Cuenca).

- **Framework:** [Astro 5](https://astro.build/) — `output: 'static'` (SSG, sin servidor).
- **Dominio:** https://clias.ucuenca.edu.ec

## Qué contiene

- Páginas informativas: qué es CLIAS, quiénes somos, el proyecto, preguntas frecuentes,
  descarga de la app SISA, política de privacidad.
- **Visor FHIR/HL7** de solo lectura.
- Carrusel de capturas de la app: por defecto usa imágenes embebidas y, si el backend
  tiene recursos publicados (`GET /recursos?tipo=IMAGEN`), los reemplaza en el cliente.

## Requisitos

- Node.js ≥ 18
- npm

## Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # sitio estático en dist/
npm run preview    # sirve dist/ para verificar
```

## Estructura

```
src/
  pages/           Rutas (.astro) — una por página
  components/      Componentes reutilizables
  layouts/         Plantillas de página
public/
  images/          Imágenes y videos (media pública)
astro.config.mjs   Configuración de Astro (site, output)
```

## Relación con el resto de CLIAS

Consume de forma opcional `clias-backend` (`/recursos`) para las capturas dinámicas.
Documentación completa del sistema en **clias-docs**.
