import React, { useState } from 'react';
import { Copy, Check, Code, Terminal, FileText } from 'lucide-react';
import { toast } from 'react-hot-toast';

const CodeBlockDemo = () => {
  const [copiedCode, setCopiedCode] = useState({});

  // Sample interview questions with code
  const sampleQuestions = [
    {
      id: 1,
      question: "Implement a function to reverse a string in JavaScript:\n```javascript\nfunction reverseString(str) {\n  return str.split('').reverse().join('');\n}\n\nconsole.log(reverseString('hello')); // 'olleh'\n```\nExplain how this works and discuss time complexity.",
      answer: "This solution works by:\n\n1. **Split**: `str.split('')` converts the string into an array of characters\n2. **Reverse**: `.reverse()` reverses the array in place\n3. **Join**: `.join('')` combines the array back into a string\n\n```javascript\n// Step by step:\nconst str = 'hello';\nconst array = str.split(''); // ['h', 'e', 'l', 'l', 'o']\nconst reversed = array.reverse(); // ['o', 'l', 'l', 'e', 'h']\nconst result = reversed.join(''); // 'olleh'\n```\n\n**Time Complexity**: O(n) where n is the length of the string\n**Space Complexity**: O(n) for the array creation\n\nAlternative approaches include using a loop or recursion."
    },
    {
      id: 2,
      question: "Write a Python function to find the factorial of a number:\n\n```python\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\n# Test\nprint(factorial(5))  # Output: 120\n```\n\nWhat are the pros and cons of this recursive approach?",
      answer: "**Recursive Approach Analysis:**\n\n```python\ndef factorial(n):\n    # Base case: stop recursion\n    if n <= 1:\n        return 1\n    # Recursive case: n! = n * (n-1)!\n    return n * factorial(n - 1)\n```\n\n**Pros:**\n- Clean and readable code\n- Follows mathematical definition\n- Easy to understand\n\n**Cons:**\n- Can cause stack overflow for large n\n- Uses O(n) space due to call stack\n- Slower than iterative approach\n\n**Iterative Alternative:**\n```python\ndef factorial_iterative(n):\n    result = 1\n    for i in range(1, n + 1):\n        result *= i\n    return result\n```\n\nThe iterative approach uses O(1) space and is more efficient for large numbers."
    }
  ];

  const detectLanguage = (code) => {
    if (code.includes('function') || code.includes('const') || code.includes('let') || code.includes('=>')) return 'javascript';
    if (code.includes('def ') || code.includes('import ') || code.includes('print(')) return 'python';
    if (code.includes('public class') || code.includes('System.out')) return 'java';
    if (code.includes('#include') || code.includes('cout')) return 'cpp';
    if (code.includes('SELECT') || code.includes('FROM')) return 'sql';
    return 'text';
  };

  const copyToClipboard = async (text, codeId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(prev => ({ ...prev, [codeId]: true }));
      setTimeout(() => {
        setCopiedCode(prev => ({ ...prev, [codeId]: false }));
      }, 2000);
      toast.success('Code copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy code');
    }
  };

  const extractCodeBlocks = (text) => {
    const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    
    let result = text;
    let codeBlocks = [];
    let match;
    
    // Extract multiline code blocks
    while ((match = codeBlockRegex.exec(text)) !== null) {
      const language = match[1] || 'text';
      const code = match[2].trim();
      const id = `code-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      codeBlocks.push({
        id,
        language,
        code,
        fullMatch: match[0],
        isMultiline: true
      });
    }
    
    return { text: result, codeBlocks };
  };

  // Creative Code Block Component
  const CreativeCodeBlock = ({ language, code, id, isMultiline = true }) => {
    const languageColors = {
      javascript: { bg: 'bg-yellow-50', border: 'border-yellow-200', accent: 'bg-yellow-500' },
      python: { bg: 'bg-blue-50', border: 'border-blue-200', accent: 'bg-blue-500' },
      java: { bg: 'bg-red-50', border: 'border-red-200', accent: 'bg-red-500' },
      cpp: { bg: 'bg-purple-50', border: 'border-purple-200', accent: 'bg-purple-500' },
      sql: { bg: 'bg-green-50', border: 'border-green-200', accent: 'bg-green-500' },
      text: { bg: 'bg-gray-50', border: 'border-gray-200', accent: 'bg-gray-500' }
    };

    const colors = languageColors[language] || languageColors.text;
    const isCopied = copiedCode[id];

    const languageIcons = {
      javascript: <FileText className="h-4 w-4" />,
      python: <Terminal className="h-4 w-4" />,
      java: <Code className="h-4 w-4" />,
      cpp: <Terminal className="h-4 w-4" />,
      sql: <FileText className="h-4 w-4" />,
      text: <FileText className="h-4 w-4" />
    };

    if (!isMultiline) {
      return (
        <span className="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">
          {code}
        </span>
      );
    }

    return (
      <div className={`${colors.bg} ${colors.border} border-2 rounded-xl overflow-hidden my-4 shadow-sm`}>
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className={`${colors.accent} w-3 h-3 rounded-full`}></div>
            <div className="flex items-center space-x-2">
              {languageIcons[language]}
              <span className="text-sm font-semibold text-gray-700 capitalize">
                {language === 'cpp' ? 'C++' : language}
              </span>
            </div>
          </div>
          
          <button
            onClick={() => copyToClipboard(code, id)}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
              isCopied 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {isCopied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Code Content */}
        <div className="p-4">
          <pre className="text-sm overflow-x-auto">
            <code className="font-mono text-gray-800 leading-relaxed whitespace-pre-wrap">
              {code}
            </code>
          </pre>
        </div>

        {/* Footer with language info */}
        <div className="px-4 py-2 bg-white border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Lines: {code.split('\n').length}</span>
            <span>Characters: {code.length}</span>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced content renderer
  const renderContent = (text) => {
    const { codeBlocks } = extractCodeBlocks(text);
    
    let renderedText = text;
    
    // Replace code blocks with placeholders first
    codeBlocks.forEach((block, index) => {
      renderedText = renderedText.replace(block.fullMatch, `__CODE_BLOCK_${index}__`);
    });

    // Handle inline code
    renderedText = renderedText.replace(/`([^`]+)`/g, (match, code) => {
      return `<span class="inline-flex items-center px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">${code}</span>`;
    });

    // Split by code block placeholders
    const parts = renderedText.split(/__CODE_BLOCK_(\d+)__/);
    
    return parts.map((part, index) => {
      if (part.match(/^\d+$/)) {
        // This is a code block index
        const blockIndex = parseInt(part);
        const block = codeBlocks[blockIndex];
        return (
          <CreativeCodeBlock
            key={`code-${index}`}
            language={block.language}
            code={block.code}
            id={block.id}
            isMultiline={block.isMultiline}
          />
        );
      } else {
        // Regular text content
        return (
          <div 
            key={`text-${index}`}
            className="text-gray-800 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: part }}
          />
        );
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            🎨 Creative Code Block Demo
          </h1>
          <p className="text-gray-600">
            See how interview questions with code are beautifully displayed with syntax highlighting and copy functionality
          </p>
        </div>

        <div className="space-y-8">
          {sampleQuestions.map((q, index) => (
            <div key={q.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
                <h2 className="text-xl font-semibold">
                  Sample Interview Question #{index + 1}
                </h2>
              </div>
              
              <div className="p-6">
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Question:</h3>
                  <div className="prose max-w-none">
                    {renderContent(q.question)}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Answer:</h3>
                  <div className="prose max-w-none">
                    {renderContent(q.answer)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">✨ Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-blue-600">Code Block Features:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• 🎨 Language-specific color themes</li>
                <li>• 📋 One-click copy to clipboard</li>
                <li>• 🔢 Line and character count</li>
                <li>• 🎯 Language detection and icons</li>
                <li>• ✨ Beautiful visual design</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-green-600">Supported Languages:</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• 🟨 JavaScript (Yellow theme)</li>
                <li>• 🐍 Python (Blue theme)</li>
                <li>• ☕ Java (Red theme)</li>
                <li>• ⚡ C++ (Purple theme)</li>
                <li>• 🗄️ SQL (Green theme)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeBlockDemo;
