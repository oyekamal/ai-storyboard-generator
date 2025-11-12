
import React, { useState } from 'react';
import type { StoryboardPanelData } from '../types';
import StoryboardPanel from './StoryboardPanel';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { DownloadIcon } from './icons/DownloadIcon';

declare var JSZip: any;

interface StoryboardDisplayProps {
    panels: StoryboardPanelData[];
    isGenerating: boolean;
}

const StoryboardDisplay: React.FC<StoryboardDisplayProps> = ({ panels, isGenerating }) => {
    const [isDownloading, setIsDownloading] = useState(false);

    const handleDownloadAll = async () => {
        if (isDownloading) return;
        setIsDownloading(true);

        try {
            const zip = new JSZip();
            const imagePanels = panels.filter(p => p.imageUrl && p.imageUrl !== 'error');

            await Promise.all(imagePanels.map(async (panel) => {
                if (panel.imageUrl) {
                    const response = await fetch(panel.imageUrl);
                    const blob = await response.blob();
                    zip.file(`panel_${panel.id + 1}.jpeg`, blob);
                }
            }));

            const content = await zip.generateAsync({ type: "blob" });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(content);
            link.download = 'storyboard.zip';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);
        } catch (err) {
            console.error("Error creating zip file", err);
        } finally {
            setIsDownloading(false);
        }
    };

    if (panels.length === 0 && !isGenerating) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-lg p-8 text-center">
                <BookOpenIcon className="w-16 h-16 text-slate-600 mb-4" />
                <h3 className="text-xl font-semibold text-slate-400">Your Storyboard Awaits</h3>
                <p className="text-slate-500 mt-2">Enter your script and click "Generate" to see the magic happen.</p>
            </div>
        );
    }

    return (
        <div className="w-full h-full bg-slate-800/50 border border-slate-700 rounded-lg shadow-inner overflow-y-auto p-4 md:p-6">
            {panels.some(p => p.imageUrl && p.imageUrl !== 'error') && (
                <div className="mb-6 text-center">
                    <button
                        onClick={handleDownloadAll}
                        disabled={isDownloading}
                        className="inline-flex items-center justify-center bg-purple-600 hover:bg-purple-700 disabled:bg-slate-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-all duration-200 shadow-md transform hover:scale-105 disabled:scale-100"
                    >
                        {isDownloading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Zipping...
                            </>
                        ) : (
                            <>
                                <DownloadIcon className="w-5 h-5 mr-2" />
                                Download All Images
                            </>
                        )}
                    </button>
                </div>
             )}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {panels.map((panel) => (
                    <StoryboardPanel key={panel.id} panel={panel} />
                ))}
            </div>
        </div>
    );
};

export default StoryboardDisplay;