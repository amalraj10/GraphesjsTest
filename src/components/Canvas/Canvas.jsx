import React, { useEffect, useRef } from 'react';
import grapesjs from 'grapesjs';
import 'grapesjs/dist/css/grapes.min.css';
import './Canvas.css';

const Canvas = ({ onEditorReady }) => {
  const editorRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const editor = grapesjs.init({
      container: canvasRef.current,
      fromElement: true,
      height: '100%',
      storageManager: false,
      panels: { defaults: [] },
      deviceManager: {
        devices: [
          {
            name: 'Desktop',
            width: '',
          },
          {
            name: 'Mobile',
            width: '320px',
            widthMedia: '480px',
          },
        ],
      },
      blockManager: {
        appendTo: '#app-blocks',
        blocks: [
          {
            id: 'text',
            label: 'Text',
            media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>`,
            category: 'Basic',
            content: '<div data-gjs-type="text">Insert your text here</div>',
          },
          {
            id: 'image',
            label: 'Image',
            media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>`,
            category: 'Basic',
            content: '<img src="https://via.placeholder.com/300x200" data-gjs-type="image" />',
          },
          {
            id: 'link',
            label: 'Link',
            media: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>`,
            category: 'Basic',
            content: '<a href="#" data-gjs-type="link">Click me</a>',
          },
        ],
      },
      selectorManager: { appendTo: '#app-styles' },
      styleManager: {
        appendTo: '#app-styles',
        sectors: [
          {
            name: 'Dimension',
            open: false,
            buildProps: ['width', 'min-height', 'padding'],
            properties: [
              {
                type: 'integer',
                name: 'The width',
                property: 'width',
                units: ['px', '%'],
                defaults: 'auto',
                min: 0,
              },
            ],
          },
          {
            name: 'Extra',
            open: false,
            buildProps: ['background-color', 'box-shadow', 'custom-prop'],
            properties: [
              {
                id: 'custom-prop',
                name: 'Custom Label',
                property: 'font-size',
                type: 'select',
                defaults: '32px',
                options: [
                  { value: '12px', name: 'Tiny' },
                  { value: '18px', name: 'Medium' },
                  { value: '32px', name: 'Big' },
                ],
              },
            ],
          },
        ],
      },
      traitManager: { appendTo: '#app-traits' },
    });

    // Register custom card component
    editor.DomComponents.addType('custom-card', {
      model: {
        defaults: {
          tagName: 'div',
          draggable: true,
          droppable: true,
          attributes: { 
            class: 'custom-card',
            'data-gjs-type': 'custom-card'
          },
          traits: [
            {
              type: 'text',
              name: 'imageUrl',
              label: 'Image URL',
              changeProp: true,
              default: 'https://via.placeholder.com/300x200/667eea/ffffff'
            },
            {
              type: 'text',
              name: 'title',
              label: 'Title',
              changeProp: true,
              default: 'Card Title'
            },
            {
              type: 'text',
              name: 'description',
              label: 'Description',
              changeProp: true,
              default: 'Card description goes here...'
            },
            {
              type: 'text',
              name: 'buttonLabel',
              label: 'Button Label',
              changeProp: true,
              default: 'Click Me'
            },
            {
              type: 'text',
              name: 'buttonUrl',
              label: 'Button URL',
              changeProp: true,
              default: '#'
            }
          ],
          components: `
            <img src="https://via.placeholder.com/300x200/667eea/ffffff" class="card-image" alt="Card Image"/>
            <div class="card-content">
              <h3 class="card-title">Card Title</h3>
              <p class="card-description">Card description goes here...</p>
              <a href="#" class="card-button">Click Me</a>
            </div>
          `,
          styles: `
            .custom-card {
              background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
              border: 1px solid #404040;
              border-radius: 16px;
              padding: 0;
              overflow: hidden;
              transition: all 0.3s ease;
              box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
              max-width: 360px;
              margin: 0 auto;
            }
            .custom-card:hover {
              transform: translateY(-4px);
              box-shadow: 0 12px 48px rgba(102, 126, 234, 0.2);
              border-color: #667eea;
            }
            .card-image {
              width: 100%;
              height: 200px;
              object-fit: cover;
              border-bottom: 1px solid #404040;
            }
            .card-content {
              padding: 24px;
            }
            .card-title {
              font-size: 20px;
              font-weight: 600;
              margin-bottom: 12px;
              color: #fff;
              line-height: 1.3;
            }
            .card-description {
              color: #aaa;
              line-height: 1.6;
              margin-bottom: 20px;
              font-size: 14px;
            }
            .card-button {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              padding: 12px 24px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
              text-decoration: none;
              border-radius: 8px;
              font-weight: 500;
              font-size: 14px;
              border: none;
              cursor: pointer;
              transition: all 0.2s ease;
            }
            .card-button:hover {
              transform: translateY(-2px);
              box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
            }
          `
        },
        init() {
          this.on('change:imageUrl', this.handleImageChange);
          this.on('change:title', this.handleTitleChange);
          this.on('change:description', this.handleDescriptionChange);
          this.on('change:buttonLabel', this.handleButtonLabelChange);
          this.on('change:buttonUrl', this.handleButtonUrlChange);
        },
        handleImageChange() {
          const img = this.find('img')[0];
          if (img) {
            img.set('attributes', { 
              src: this.get('imageUrl'),
              alt: 'Card Image'
            });
          }
        },
        handleTitleChange() {
          const title = this.find('h3')[0];
          if (title) {
            title.set('content', this.get('title'));
          }
        },
        handleDescriptionChange() {
          const desc = this.find('p')[0];
          if (desc) {
            desc.set('content', this.get('description'));
          }
        },
        handleButtonLabelChange() {
          const button = this.find('a')[0];
          if (button) {
            button.set('content', this.get('buttonLabel'));
          }
        },
        handleButtonUrlChange() {
          const button = this.find('a')[0];
          if (button) {
            button.set('attributes', { 
              href: this.get('buttonUrl')
            });
          }
        }
      }
    });

    // Add custom card to block manager
    editor.BlockManager.add('custom-card', {
      label: 'Custom Card',
      content: { type: 'custom-card' },
      category: 'Custom Components',
      media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 6h-4v1h4v-1zm-2 4H9v-1h4v1zm6 0h-2v-1h2v1zm0 2h-2v-1h2v1zm1.5 2h-15V6h15v12z"/></svg>'
    });

    editorRef.current = editor;
    if (onEditorReady) {
      onEditorReady(editor);
    }

    return () => {
      editor.destroy();
    };
  }, [onEditorReady]);

  return (
    <div className="canvas-container">
      <div className="editor-area">
        <div className="canvas-header">
          <h2>Canvas</h2>
          <p>Design your components here</p>
        </div>
        <div ref={canvasRef} className="grapesjs-canvas" />
      </div>
      <div className="right-panel">
        <div id="app-styles" className="styles-container" />
        <div id="app-traits" className="traits-container" />
      </div>
    </div>
  );
};

export default Canvas;