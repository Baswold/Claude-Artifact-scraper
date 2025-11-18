import { useState } from 'react';
import { Copy, Check, Download, Maximize2, Minimize2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function CodeViewer({ code, language, title }) {
  const [copied, setCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy code:', error);
    }
  };

  const downloadCode = () => {
    const extension = {
      react: 'jsx',
      javascript: 'js',
      html: 'html',
      svg: 'svg',
      mermaid: 'mmd',
      css: 'css'
    }[language] || 'txt';

    const filename = `${title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${extension}`;
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const getLanguageColor = (lang) => {
    const colors = {
      react: '#61dafb',
      javascript: '#f7df1e',
      html: '#e34c26',
      svg: '#ff9900',
      mermaid: '#ff3670',
      css: '#264de4'
    };
    return colors[lang] || '#888';
  };

  return (
    <div className={`code-viewer ${isExpanded ? 'expanded' : ''}`}>
      {/* Header */}
      <div className="code-viewer-header">
        <Badge
          className="language-badge"
          style={{ backgroundColor: getLanguageColor(language) }}
        >
          {language.toUpperCase()}
        </Badge>

        <div className="code-viewer-actions">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="action-btn"
            title={isExpanded ? 'Minimize' : 'Maximize'}
          >
            {isExpanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={downloadCode}
            className="action-btn"
            title="Download code"
          >
            <Download size={16} />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={copyToClipboard}
            className="action-btn"
            title={copied ? 'Copied!' : 'Copy code'}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </Button>
        </div>
      </div>

      {/* Code Content */}
      <div className="code-content">
        <pre className="code-block">
          <code className={`language-${language}`}>
            {code}
          </code>
        </pre>
      </div>

      {/* Line Count */}
      <div className="code-footer">
        <span className="line-count">
          {code.split('\n').length} lines • {code.length} characters
        </span>
      </div>

      <style>{`
        .code-viewer {
          background: rgba(0, 0, 0, 0.8);
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.1);
          margin: 1rem 0;
          transition: all 0.3s;
        }

        .code-viewer.expanded {
          position: fixed;
          top: 5vh;
          left: 5vw;
          right: 5vw;
          bottom: 5vh;
          z-index: 1000;
          margin: 0;
        }

        .code-viewer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .language-badge {
          font-size: 12px;
          font-weight: 600;
          color: white;
          border: none;
        }

        .code-viewer-actions {
          display: flex;
          gap: 0.5rem;
        }

        .action-btn {
          color: rgba(255, 255, 255, 0.7);
          padding: 6px;
        }

        .action-btn:hover {
          color: white;
          background: rgba(255, 255, 255, 0.1);
        }

        .code-content {
          max-height: 400px;
          overflow: auto;
          padding: 1rem;
        }

        .expanded .code-content {
          max-height: calc(90vh - 100px);
        }

        .code-block {
          margin: 0;
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', 'Consolas', monospace;
          font-size: 14px;
          line-height: 1.6;
          color: #f8f8f2;
          white-space: pre;
          overflow-x: auto;
        }

        .code-block code {
          display: block;
          padding: 0;
          background: none;
        }

        .code-footer {
          padding: 0.5rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .line-count {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.5);
          font-family: monospace;
        }

        /* Syntax highlighting (basic) */
        .language-react .keyword,
        .language-javascript .keyword {
          color: #ff79c6;
        }

        .language-html .tag {
          color: #50fa7b;
        }

        /* Scrollbar styling */
        .code-content::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        .code-content::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }

        .code-content::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }

        .code-content::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 768px) {
          .code-block {
            font-size: 12px;
          }

          .code-content {
            max-height: 300px;
          }
        }
      `}</style>
    </div>
  );
}
