
import React from 'react';
import type { StoryboardPanelData } from '../types';

interface StoryboardPanelProps {
    panel: StoryboardPanelData;
}

const StoryboardPanel: React.FC<StoryboardPanelProps> = ({ panel }) => {
    return (
        <div className="bg-slate-900/70 rounded-lg overflow-hidden shadow-lg border border-slate-700/50 flex flex-col">
            <div className="aspect-video bg-slate-800 flex items-center justify-center">
                {panel.isGenerating && (
                     <div className="flex flex-col items-center justify-center text-slate-500">
                        <svg className="animate-spin h-8 w-8 text-purple-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="mt-2 text-sm">Generating Image...</p>
                    </div>
                )}
                {panel.imageUrl && panel.imageUrl !== 'error' && (
                    <img src={panel.imageUrl} alt={panel.imagePrompt} className="w-full h-full object-cover" />
                )}
                {panel.imageUrl === 'error' && (
                     <div className="flex flex-col items-center justify-center text-red-400 p-4">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
                           <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                        <p className="mt-2 text-sm text-center">Image failed to generate.</p>
                    </div>
                )}
            </div>
            <div className="p-4 bg-slate-800/50">
                <p className="text-sm text-slate-400 italic leading-relaxed">"{panel.scriptText}"</p>
            </div>
        </div>
    );
};

export default StoryboardPanel;
