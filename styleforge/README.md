# StyleForge — Aplicación Web Interactiva para la Creación de Personajes y Experimentación de Estilos

**Autor:** Louis Canales  
**Institución:** Universidad Interamericana de Puerto Rico, Recinto de Fajardo  
**Departamento:** Ciencias y Tecnología (COMP 2051 / COMP 2200)  
**Fecha:** 3 de diciembre de 2026  

## Propósito del Sitio
StyleForge es una aplicación web responsiva diseñada para que escritores, jugadores de rol (RPG), diseñadores de conceptos y entusiastas de la moda urbana o alternativa puedan visualizar personajes originales (OCs) y experimentar con combinaciones de vestimenta en tiempo real sin necesidad de saber dibujar.

## Estructura del Proyecto
- `index.html`: Página de inicio, presentación de arquitectura de capas y tabla comparativa de mercado.
- `studio.html`: Estudio interactivo en tiempo real con selector de prendas, generación aleatoria y guardado en `localStorage`.
- `catalog.html`: Catálogo de prendas y accesorios con filtrado dinámico por categoría.
- `about.html`: Historia del proyecto, público objetivo y perfil del desarrollador.
- `contact.html`: Formulario interactivo de sugerencias con validación en JavaScript.
- `css/styles.css`: Hojas de estilo con diseño responsivo, tema oscuro neutro y cumplimiento de estándares W3C.
- `js/app.js`: Lógica de interactividad del estudio, filtros del catálogo y validación de formularios.

## Tecnologías Utilizadas
- **HTML5:** Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) y optimización SEO básica.
- **CSS3:** Diseño responsivo con CSS Grid, Flexbox y variables personalizadas.
- **JavaScript (Vanilla ES6):** Manipulación del DOM, filtrado dinámico, validación de formularios y almacenamiento local.

## Instalación y Ejecución
1. Clonar o descargar este repositorio en su computadora.
2. Abrir la carpeta del proyecto en Visual Studio Code o directamente en el explorador de archivos.
3. Hacer doble clic sobre `index.html` para abrir la aplicación en cualquier navegador web moderno (Chrome, Edge, Firefox, Safari). No requiere servidor ni dependencias externas.