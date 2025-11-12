
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface ScriptInputProps {
    script: string;
    onScriptChange: (script: string) => void;
    onGenerate: () => void;
    isGenerating: boolean;
}

const ScriptInput: React.FC<ScriptInputProps> = ({ script, onScriptChange, onGenerate, isGenerating }) => {
    return (
        <div className="bg-slate-800/50 p-6 rounded-lg shadow-lg h-full flex flex-col border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-purple-300">Enter Your Script</h2>
            <textarea
                className="w-full h-full flex-grow bg-slate-900 border border-slate-600 rounded-md p-4 text-slate-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 resize-none mb-4 min-h-[300px] lg:min-h-0"
                placeholder="INT. COFFEE SHOP - DAY

A young WRITER (20s) types furiously on a laptop. The cup next to them is empty.

WRITER
(to themself)
Just one more scene..."
                value={script}
                onChange={(e) => onScriptChange(e.target.value)}
                disabled={isGenerating}
            />
            <button
                onClick={onGenerate}
                disabled={isGenerating}
                className="w-full flex items-center justify-center bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 shadow-lg transform hover:scale-105 disabled:scale-100"
            >
                {isGenerating ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        Generate Storyboard
                    </>
                )}
            </button>
        </div>
    );
};

export default ScriptInput;
