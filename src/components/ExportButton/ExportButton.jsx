import React from 'react';
import { Download } from 'lucide-react';
import './ExportButton.css';

const ExportButton = ({ onExport }) => {
  return (
    <button className="export-button" onClick={onExport}>
      <Download size={18} style={{marginRight: '8px'}} />
      Export as HTML
    </button>
  );
};

export default ExportButton;