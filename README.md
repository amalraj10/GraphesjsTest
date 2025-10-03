# GrapesJS Card Builder

A modern, dark-themed visual card builder powered by GrapesJS and React. Design beautiful cards with drag-and-drop components and export them as HTML.

## Features

- 🎨 **Visual Editor**: Drag-and-drop interface for building custom cards
- 🌙 **Dark Theme**: Modern, professional dark UI design
- 📦 **Custom Components**: Pre-built card components with customizable properties
- 🎯 **Style Manager**: Real-time styling with visual controls
- 💾 **Export**: Download your designs as standalone HTML files
- ⚡ **Fast**: Built with Vite for lightning-fast development

## Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** (comes with Node.js)

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd grapesjs-card-builder
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Project

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will open at `http://localhost:5173` (or another port if 5173 is busy).

### Build for Production

Create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
grapesjs-card-builder/
├── src/
│   ├── components/
│   │   ├── Canvas/          # Main GrapesJS editor
│   │   ├── Sidebar/         # Component blocks sidebar
│   │   ├── ExportButton/    # Export functionality
│   │   └── Card/            # Custom card component
│   ├── styles/
│   │   └── global.css       # Global styles and GrapesJS theming
│   ├── App.jsx              # Main application component
│   ├── App.css              # App-level styles
│   ├── index.css            # Root styles
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── index.html               # HTML template
└── package.json             # Project dependencies
```

## Usage

1. **Add Components**: Drag blocks from the left sidebar onto the canvas
2. **Customize**: Select components to edit their properties in the right panel
3. **Style**: Use the style manager to adjust colors, spacing, and more
4. **Export**: Click the export button to download your design as HTML

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **GrapesJS** - Visual web builder framework
- **CSS3** - Styling with modern dark theme

## License

MIT
