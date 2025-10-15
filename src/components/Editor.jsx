import { useState } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { oneDark } from '@codemirror/theme-one-dark';
import { Play, RotateCcw, Eye, EyeOff, CheckCircle, XCircle } from 'lucide-react';

export default function Editor({ exercise, onComplete }) {
  const [code, setCode] = useState(exercise.starterCode);
  const [output, setOutput] = useState('');
  const [testResults, setTestResults] = useState([]);
  const [showSolution, setShowSolution] = useState(false);
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains('dark')
  );

  // Watch for theme changes
  useState(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  });

  const runCode = () => {
    setOutput('');
    setTestResults([]);
    
    try {
      // Create a safe eval environment
      const userCode = code;
      
      // Run test cases
      const results = exercise.testCases.map((testCase, index) => {
        try {
          // Execute user code
          const func = new Function(`
            ${userCode}
            return solution;
          `)();
          
          const result = func(...(testCase.input || []));
          
          // Check result
          let passed = false;
          if (testCase.expected !== undefined) {
            passed = JSON.stringify(result) === JSON.stringify(testCase.expected);
          } else if (testCase.expectedType) {
            if (testCase.expectedType === 'promise') {
              passed = result instanceof Promise;
            } else {
              passed = typeof result === testCase.expectedType;
            }
          }
          
          return {
            passed,
            description: testCase.description,
            expected: testCase.expected,
            received: result,
            index: index + 1
          };
        } catch (err) {
          return {
            passed: false,
            description: testCase.description,
            error: err.message,
            index: index + 1
          };
        }
      });
      
      setTestResults(results);
      
      const allPassed = results.every(r => r.passed);
      if (allPassed) {
        setOutput('✅ Mubarak! Saare test cases pass ho gaye!');
        if (onComplete) {
          onComplete();
        }
      } else {
        setOutput('❌ Kuch test cases fail ho gaye. Dobara koshish karein.');
      }
    } catch (err) {
      setOutput(`❌ Error: ${err.message}`);
    }
  };

  const resetCode = () => {
    setCode(exercise.starterCode);
    setOutput('');
    setTestResults([]);
    setShowSolution(false);
  };

  const toggleSolution = () => {
    if (!showSolution) {
      setCode(exercise.solution);
      setShowSolution(true);
    } else {
      setCode(exercise.starterCode);
      setShowSolution(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Editor */}
      <div className="card overflow-hidden">
        <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 border-b border-gray-200 dark:border-gray-600">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Code Editor
          </span>
        </div>
        <CodeMirror
          value={code}
          height="300px"
          theme={isDark ? oneDark : 'light'}
          extensions={[javascript({ jsx: true })]}
          onChange={(value) => setCode(value)}
          className="text-sm"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-2">
        <button onClick={runCode} className="btn-primary flex items-center space-x-2">
          <Play size={18} />
          <span>Run Code</span>
        </button>
        
        <button onClick={resetCode} className="btn-secondary flex items-center space-x-2">
          <RotateCcw size={18} />
          <span>Reset</span>
        </button>
        
        <button onClick={toggleSolution} className="btn-secondary flex items-center space-x-2">
          {showSolution ? <EyeOff size={18} /> : <Eye size={18} />}
          <span>{showSolution ? 'Hide Solution' : 'Show Solution'}</span>
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="card p-4">
          <h3 className="font-semibold mb-2 text-gray-900 dark:text-gray-100">Output:</h3>
          <p className="text-sm whitespace-pre-wrap text-gray-800 dark:text-gray-200">{output}</p>
        </div>
      )}

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="card p-4">
          <h3 className="font-semibold mb-3 text-gray-900 dark:text-gray-100">Test Results:</h3>
          <div className="space-y-2">
            {testResults.map((result) => (
              <div
                key={result.index}
                className={`p-3 rounded-lg border ${
                  result.passed
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                }`}
              >
                <div className="flex items-start space-x-2">
                  {result.passed ? (
                    <CheckCircle className="text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" size={18} />
                  ) : (
                    <XCircle className="text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" size={18} />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Test #{result.index}: {result.description}
                    </p>
                    {!result.passed && result.error && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1">Error: {result.error}</p>
                    )}
                    {!result.passed && result.expected !== undefined && (
                      <div className="text-xs mt-1 space-y-0.5">
                        <p className="text-gray-600 dark:text-gray-400">
                          Expected: {JSON.stringify(result.expected)}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400">
                          Received: {JSON.stringify(result.received)}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hints */}
      {exercise.hints && exercise.hints.length > 0 && (
        <div className="card p-4 bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
          <h3 className="font-semibold mb-2 text-blue-900 dark:text-blue-100">💡 Hints:</h3>
          <ul className="list-disc list-inside space-y-1 text-sm text-blue-800 dark:text-blue-200">
            {exercise.hints.map((hint, i) => (
              <li key={i}>{hint}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

