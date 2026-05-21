
# Test RM - Rick and Morty App

Aplicación web construida con **Next.js** que consume la API de Rick and Morty. Utiliza **Material UI** para la interfaz, **Context API** para el manejo de estado global, **Jest** y **React Testing Library** para pruebas, y **json-server** para simular datos locales.

---
![Pantalla principal](./assets/screenshot.png)

## 🚀 Requisitos

- Node.js >= 18
- npm o yarn

---
## 📦 Instalación

Clona el repositorio y ejecuta:

```bash
git clone https://github.com/tu-usuario/Test-FE-RM.git
cd Test-FE-RM
npm install # o yarn install
```

---
## ▶️ Uso

### 1. Iniciar el servidor de desarrollo

```bash
npm run dev
# o
yarn dev
```
La app estará disponible en [http://localhost:3000](http://localhost:3000)

### 2. Simular API local con JSON Server

```bash
npm run json-server
# o
npx json-server --watch db.json --port 3001
```
Esto levantará un servidor en [http://localhost:3001](http://localhost:3001)

---
## 🧪 Pruebas

Ejecuta los tests con:

```bash
npm test
# o
yarn test
```

---
## 🗂️ Estructura del proyecto

```
src/
	app/           # Páginas y layout principal
	componets/     # Componentes reutilizables
	context/       # Context API
	services/      # Lógica de consumo de API
	styles/        # Estilos CSS/Modules
public/          # Recursos estáticos
db.json          # Datos simulados para json-server
```

---

