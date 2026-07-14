# TestVideoFrontend

Frontend desarrollado con **React**, **Vite**, **TypeScript** y **Tailwind CSS** para la prueba técnica de Flumotion.

## Tecnologías

- React
- Vite
- TypeScript
- Axios
- Tailwind CSS
- Lucide React

---

## Requisitos

- Node.js 18 o superior
- npm

---

## Instalación

Clonar el repositorio o descomprimir el archivo ZIP.

Instalar las dependencias:

```bash
npm install
```

---

## Ejecutar en modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en:

```
http://localhost:5173
```

---

## Configuración

Este proyecto consume el backend desarrollado para la prueba técnica.

Asegúrese de que el backend esté ejecutándose en:

```
http://localhost:3000
```

Los datos son obtenidos desde el endpoint:

```
GET /getmedias
```

---

## Funcionalidades

- Listado de videos.
- Selección de una media desde la galería.
- Reproductor principal utilizando el iframe propietario indicado en la prueba técnica.
- Construcción dinámica del player utilizando la propiedad `mediaroute`.
- Interfaz responsive.
- Estilos desarrollados con Tailwind CSS.

---

## Estructura del proyecto

```
src/
│
├── components/
├── interfaces/
├── pages/
├── services/
├── App.tsx
└── main.tsx
```

---

## Notas

- El frontend consume el backend desarrollado para esta prueba.
- La reproducción de los videos se realiza mediante el iframe proporcionado por Flumotion, utilizando el parámetro `injectSrc`.
- La interfaz mantiene la estructura solicitada en el mockup entregado como parte de la prueba técnica.

---

## Autor

**Fabián Salcedo**

Desarrollador Full Stack