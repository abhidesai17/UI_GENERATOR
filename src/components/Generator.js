import React, { useState, useEffect, useRef } from 'react';
import { Card, Input, Button, Modal } from '.';

// In a real app we would import this, but here we inline for iframe injection
const STYLES = `
/* Global Styles */
body { margin: 0; padding: 20px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif; color: #333; background-color: #f5f5f5; }
/* Utility */
.flex { display: flex; }
.gap-4 { gap: 1rem; }
.dashboard-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
.two-column-layout { display: flex; gap: 20px; }
.column { flex: 1; }
/* Components */
.btn { padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; font-size: 14px; fontWeight: 500; transition: all 0.2s ease; }
.btn-primary { background-color: #007bff; color: white; }
.btn-secondary { background-color: #6c757d; color: white; }
.btn-danger { background-color: #dc3545; color: white; }
.card { background-color: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); padding: 20px; margin-bottom: 20px; border: 1px solid #e0e0e0; }
.card-title { font-size: 18px; font-weight: 600; margin-bottom: 15px; color: #333; }
.input { padding: 10px 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px; width: 100%; box-sizing: border-box; }
.table { width: 100%; border-collapse: collapse; background-color: white; }
.table th { background-color: #f8f9fa; border-bottom: 2px solid #dee2e6; padding: 12px; text-align: left; font-weight: 600; color: #495057; }
.table td { padding: 12px; border-bottom: 1px solid #dee2e6; color: #495057; }
.navbar { display: flex; justify-content: space-between; align-items: center; padding: 15px 20px; background-color: white; border-bottom: 1px solid #dee2e6; box-shadow: 0 2px 4px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 50; }
.navbar-brand { font-size: 20px; font-weight: 600; color: #007bff; }
.navbar-nav { display: flex; gap: 20px; align-items: center; }
.sidebar { position: fixed; left: 0; top: 0; bottom: 0; background-color: #f8f9fa; border-right: 1px solid #dee2e6; padding: 20px; overflow-y: auto; z-index: 100; }
`;

export default function Generator({ currentPlan }) {
  const [generatedCode, setGeneratedCode] = useState('');
  const [showModal, setShowModal] = useState(false);
  const iframeRef = useRef(null);

  const generateReactCode = () => {
    if (!currentPlan) {
      setGeneratedCode('// No UI plan available. Please generate a plan first using the Planner agent.');
      setShowModal(true);
      return;
    }

    try {
      const plan = typeof currentPlan === 'string' ? JSON.parse(currentPlan) : currentPlan;
      // Basic validation
      if (!plan.layout || !plan.components) {
        throw new Error("Invalid plan structure");
      }

      const code = generateCodeFromPlan(plan);
      setGeneratedCode(code);
      // Wait for state update then render? No, use the value directly
      setTimeout(() => renderPreview(code), 0);
    } catch (error) {
      setGeneratedCode(`// Error: ${error.message}. Please check the plan.`);
      setShowModal(true);
    }
  };

  const renderPreview = (code) => {
    if (!iframeRef.current) return;

    const iframe = iframeRef.current;
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>${STYLES}</style>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/recharts/umd/Recharts.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  
  <script type="text/babel">
    const { useState, useEffect } = React;
  
    // Component Definitions using Classes
    window.Button = ({ children, onClick, disabled = false, variant = 'primary', className = '' }) => 
      React.createElement('button', { className: 'btn btn-' + variant + ' ' + className, onClick, disabled }, children);

    window.Card = ({ children, title, className = '' }) => 
      React.createElement('div', { className: 'card ' + className },
        title ? React.createElement('div', { className: 'card-title' }, title) : null,
        children
      );

    window.Input = ({ type = 'text', placeholder = '', value = '', onChange, disabled = false, className = '' }) => 
      React.createElement('input', { type, placeholder, value, onChange, disabled, className: 'input ' + className });

    window.Table = ({ data = [], columns = [], className = '' }) => {
      const headers = columns.map((col, i) => React.createElement('th', { key: i }, col.header));
      const rows = data.map((row, i) => React.createElement('tr', { key: i },
        columns.map((col, j) => React.createElement('td', { key: j }, col.accessor ? row[col.accessor] : row[j]))
      ));
      return React.createElement('table', { className: 'table ' + className },
        React.createElement('thead', null, React.createElement('tr', null, headers)),
        React.createElement('tbody', null, rows)
      );
    };
    
    window.Navbar = ({ children, className = '' }) =>
      React.createElement('nav', { className: 'navbar ' + className },
        React.createElement('div', { className: 'navbar-brand' }, 'UI Generator'),
        React.createElement('div', { className: 'navbar-nav' }, children)
      );

    window.Sidebar = ({ isOpen = true, children, width = 250, className = '' }) => {
      if (!isOpen) return null;
      return React.createElement('div', { className: 'sidebar ' + className, style: { width: width + 'px' } }, children);
    };

    window.Chart = ({ data = [], type = 'line', className = '' }) => 
       React.createElement('div', { className: 'card ' + className, style: { height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center' } }, type + ' chart placeholder');

    window.Modal = ({ isOpen, onClose, children, title = '' }) => {
      if (!isOpen) return null;
      return React.createElement('div', { 
        style: { position: 'fixed', top:0, left:0, right:0, bottom:0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
        onClick: onClose
      }, React.createElement('div', { className: 'card', style: { minWidth: 300 }, onClick: e => e.stopPropagation() },
          React.createElement('div', { className: 'flex justify-between items-center', style: {marginBottom: 15} }, 
            title ? React.createElement('div', { className: 'card-title', style: {margin:0} }, title) : null,
            React.createElement('button', { onClick: onClose, style: {border:'none', background:'none', fontSize:20, cursor:'pointer'} }, '×')
          ),
          children
      ));
    };

    // Make components global for JSX usage
    window.components = { Button, Card, Input, Table, Navbar, Sidebar, Chart, Modal };
  </script>
</head>
<body>
  <div id="root"></div>
  <script type="text/babel">
    try {
      ${code}

      const root = ReactDOM.createRoot(document.getElementById('root'));
      root.render(<GeneratedUI />);
    } catch (error) {
      console.error('Code evaluation error:', error);
      document.getElementById('root').innerHTML = '<div style="color:red; padding: 20px;">Error evaluating code: ' + error.message + '</div>';
    }
  </script>
</body>
</html>`;

    try {
      iframeDoc.open();
      iframeDoc.write(html);
      iframeDoc.close();
    } catch (error) {
      console.error('Error rendering preview:', error);
    }
  };

  useEffect(() => {
    if (generatedCode && iframeRef.current) {
      renderPreview(generatedCode);
    }
  }, [generatedCode]);

  const generateCodeFromPlan = (plan) => {
    const { layout, components } = plan;

    let code = `function GeneratedUI() {
  return (
    <div className="container">
`;

    if (layout.type === 'dashboard') {
      code += generateDashboardLayout(components);
    } else if (layout.type === 'two-column') {
      code += generateTwoColumnLayout(components);
    } else {
      // Single column
      components.forEach(comp => {
        code += generateComponentCode(comp, `      `);
      });
    }

    code += `    </div>
  );
}`;
    return code;
  };

  const generateTwoColumnLayout = (components) => {
    const midPoint = Math.ceil(components.length / 2);
    let code = `      <div className="two-column-layout">
        <div className="column">
`;
    components.slice(0, midPoint).forEach((comp) => {
      code += generateComponentCode(comp, `          `);
    });
    code += `        </div>
        <div className="column">
`;
    components.slice(midPoint).forEach((comp) => {
      code += generateComponentCode(comp, `          `);
    });
    code += `        </div>
      </div>
`;
    return code;
  };

  const generateDashboardLayout = (components) => {
    let code = `      <div className="dashboard-grid">
`;
    components.forEach((comp) => {
      code += `        <div>
${generateComponentCode(comp, `          `)}
        </div>
`;
    });
    code += `      </div>
`;
    return code;
  };

  const generateComponentCode = (component, indent = '') => {
    const { id, type, props, children } = component;
    let code = `${indent}<${type}`;
    if (id) code += ` key="${id}"`;

    Object.entries(props).forEach(([key, value]) => {
      if (typeof value === 'string') {
        code += ` ${key}="${value}"`;
      } else if (typeof value === 'boolean') {
        code += ` ${key}={${value}}`;
      } else if (typeof value === 'object') {
        code += ` ${key}={${JSON.stringify(value)}}`;
      } else {
        code += ` ${key}={${value}}`;
      }
    });

    if (children && children.length > 0) {
      code += `>\n`;
      children.forEach((child) => {
        if (typeof child === 'string') {
          code += `${indent}  ${child}\n`;
        } else if (typeof child === 'object') {
          // Recursive generation for nested components
          code += generateComponentCode(child, `${indent}  `);
        }
      });
      code += `${indent}</${type}>\n`;
    } else {
      code += ` />\n`;
    }
    return code;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
  };

  return (
    <div>
      <Card title="⚙️ Generator Agent">
        <p className="description">
          Converts validated UI plans into React JavaScript code with live preview.
        </p>

        <div className="form-group" style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>
            Current Plan:
          </label>
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '10px',
            borderRadius: '4px',
            maxHeight: '100px',
            overflow: 'auto',
            fontSize: '12px',
            fontFamily: 'monospace',
            border: '1px solid #ddd',
            color: '#666'
          }}>
            {currentPlan ? JSON.stringify(currentPlan, null, 2) : '// No plan available'}
          </div>
        </div>

        <Button onClick={generateReactCode} disabled={!currentPlan}>
          Generate React Code
        </Button>
      </Card>

      {/* Live Preview & Code Editor */}
      <div className="two-column-layout">
        <div style={{ flex: 1 }}>
          <Card title="💻 Editable Code">
            <textarea
              value={generatedCode}
              onChange={(e) => setGeneratedCode(e.target.value)}
              style={{
                width: '100%',
                height: '400px',
                fontFamily: 'monospace',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                resize: 'vertical'
              }}
              placeholder="// Generated code will appear here..."
            />
          </Card>
        </div>
        <div style={{ flex: 1 }}>
          <Card title="🔍 Live Preview">
            <iframe
              ref={iframeRef}
              style={{
                width: '100%',
                height: '400px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                backgroundColor: 'white'
              }}
              title="UI Preview"
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
