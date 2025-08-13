import { useState, useCallback } from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Undo,
  Redo,
  Type,
  Heading1,
  Heading2,
  Heading3,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Code
} from 'lucide-react';

interface TipTapEditorProps {
  content: string;
  onChange?: (content: string) => void;
  className?: string;
}

export function TipTapEditor({ content, onChange, className = '' }: TipTapEditorProps) {
  const [editorContent, setEditorContent] = useState(content);
  const [selection, setSelection] = useState<{ start: number; end: number } | null>(null);

  const handleContentChange = useCallback((newContent: string) => {
    setEditorContent(newContent);
    onChange?.(newContent);
  }, [onChange]);

  const applyFormat = useCallback((format: string, value?: string) => {
    const editorElement = document.getElementById('tiptap-editor');
    if (!editorElement) return;

    editorElement.focus();
    
    switch (format) {
      case 'bold':
        document.execCommand('bold', false, '');
        break;
      case 'italic':
        document.execCommand('italic', false, '');
        break;
      case 'underline':
        document.execCommand('underline', false, '');
        break;
      case 'insertUnorderedList':
        document.execCommand('insertUnorderedList', false, '');
        break;
      case 'insertOrderedList':
        document.execCommand('insertOrderedList', false, '');
        break;
      case 'formatBlock':
        document.execCommand('formatBlock', false, value || 'div');
        break;
      case 'justifyLeft':
        document.execCommand('justifyLeft', false, '');
        break;
      case 'justifyCenter':
        document.execCommand('justifyCenter', false, '');
        break;
      case 'justifyRight':
        document.execCommand('justifyRight', false, '');
        break;
      case 'undo':
        document.execCommand('undo', false, '');
        break;
      case 'redo':
        document.execCommand('redo', false, '');
        break;
      case 'createLink':
        const url = prompt('Enter URL:');
        if (url) {
          document.execCommand('createLink', false, url);
        }
        break;
      case 'insertHTML':
        document.execCommand('insertHTML', false, value || '');
        break;
      default:
        break;
    }
  }, []);

  const handleInput = useCallback((event: React.FormEvent<HTMLDivElement>) => {
    const target = event.target as HTMLDivElement;
    handleContentChange(target.innerHTML);
  }, [handleContentChange]);

  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
    // Handle keyboard shortcuts
    if (event.metaKey || event.ctrlKey) {
      switch (event.key) {
        case 'b':
          event.preventDefault();
          applyFormat('bold');
          break;
        case 'i':
          event.preventDefault();
          applyFormat('italic');
          break;
        case 'u':
          event.preventDefault();
          applyFormat('underline');
          break;
        case 'z':
          event.preventDefault();
          if (event.shiftKey) {
            applyFormat('redo');
          } else {
            applyFormat('undo');
          }
          break;
        default:
          break;
      }
    }
  }, [applyFormat]);

  return (
    <div className={`border border-border rounded-lg bg-card ${className}`}>
      {/* Toolbar */}
      <div className="border-b border-border p-3 flex items-center gap-1 flex-wrap">
        {/* Text Formatting */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('bold')}
          className="h-8 w-8 p-0"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('italic')}
          className="h-8 w-8 p-0"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('underline')}
          className="h-8 w-8 p-0"
        >
          <Underline className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Headings */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('formatBlock', 'h1')}
          className="h-8 w-8 p-0"
        >
          <Heading1 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('formatBlock', 'h2')}
          className="h-8 w-8 p-0"
        >
          <Heading2 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('formatBlock', 'h3')}
          className="h-8 w-8 p-0"
        >
          <Heading3 className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Lists */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('insertUnorderedList')}
          className="h-8 w-8 p-0"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('insertOrderedList')}
          className="h-8 w-8 p-0"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('formatBlock', 'blockquote')}
          className="h-8 w-8 p-0"
        >
          <Quote className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Alignment */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('justifyLeft')}
          className="h-8 w-8 p-0"
        >
          <AlignLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('justifyCenter')}
          className="h-8 w-8 p-0"
        >
          <AlignCenter className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('justifyRight')}
          className="h-8 w-8 p-0"
        >
          <AlignRight className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Link */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('createLink')}
          className="h-8 w-8 p-0"
        >
          <Link className="h-4 w-4" />
        </Button>

        <Separator orientation="vertical" className="h-6 mx-1" />

        {/* Undo/Redo */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('undo')}
          className="h-8 w-8 p-0"
        >
          <Undo className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => applyFormat('redo')}
          className="h-8 w-8 p-0"
        >
          <Redo className="h-4 w-4" />
        </Button>
      </div>

      {/* Editor */}
      <div className="p-4">
        <div
          id="tiptap-editor"
          contentEditable
          suppressContentEditableWarning
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          className="min-h-[400px] outline-none prose prose-sm max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
          style={{
            fontSize: 'var(--font-size)',
            lineHeight: '1.6'
          }}
          dangerouslySetInnerHTML={{ __html: editorContent }}
        />
      </div>
    </div>
  );
}