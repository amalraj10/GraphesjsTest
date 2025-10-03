import React, { useRef } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Canvas from "./components/Canvas/Canvas";
import ExportButton from "./components/ExportButton/ExportButton";
import "./styles/global.css";
import "./App.css";

function App() {
  const editorRef = useRef(null);

  const handleExport = () => {
    if (editorRef.current) {
      const html = editorRef.current.getHtml();
      const css = editorRef.current.getCss();
      const fullHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Exported Design</title>
  <style>
    ${css}
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background: #0f0f0f;
      color: #fff;
      padding: 20px;
      margin: 0;
      min-height: 100vh;
    }
    .custom-card {
      margin: 20px auto;
    }
  </style>
</head>
<body>
  ${html}
</body>
</html>`;

      const blob = new Blob([fullHtml], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "design.html";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="app">
      <Sidebar />
      <div className="main-content">
        <Canvas
          onEditorReady={(editor) => {
            editorRef.current = editor;
          }}
        />
        <div className="export-section">
          <ExportButton onExport={handleExport} />
        </div>
      </div>
    </div>
  );
}

export default App;
