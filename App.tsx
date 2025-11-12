
import React, { useState, useCallback, useRef, useEffect } from 'react';
// FIX: Import AppView as a value to use its enum members, and use type modifier for type-only imports.
import { AppView, type StoryboardPanelData, type ChatMessage } from './types';
import { generateScenePrompts, generateImage, createChat } from './services/geminiService';
import type { ScriptAnalysis, Scene } from './services/geminiService';
import ScriptInput from './components/ScriptInput';
import StoryboardDisplay from './components/StoryboardDisplay';
import ChatWindow from './components/ChatWindow';
import ViewSwitcher from './components/ViewSwitcher';
import { BookOpenIcon } from './components/icons/BookOpenIcon';
import { ChatBubbleIcon } from './components/icons/ChatBubbleIcon';
import type { Chat } from '@google/genai';

const App: React.FC = () => {
    const [script, setScript] = useState<string>('');
    const [storyboardPanels, setStoryboardPanels] = useState<StoryboardPanelData[]>([]);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    // FIX: Initialize state with AppView enum member for type safety and clarity.
    const [currentView, setCurrentView] = useState<AppView>(AppView.Storyboard);

    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
    const [isChatting, setIsChatting] = useState<boolean>(false);
    const chatRef = useRef<Chat | null>(null);

    useEffect(() => {
        chatRef.current = createChat();
        setChatMessages([{ id: 1, text: "Hello! How can I help you with your film project today?", sender: 'bot' }]);
    }, []);

    const handleGenerateStoryboard = useCallback(async () => {
        if (!script.trim()) {
            setError("Script cannot be empty.");
            return;
        }
        setIsGenerating(true);
        setError(null);
        setStoryboardPanels([]);

        try {
            const { scenes }: ScriptAnalysis = await generateScenePrompts(script);
            if (!scenes || scenes.length === 0) {
              setError("Could not extract any scenes from the script. Please try a different format.");
              setIsGenerating(false);
              return;
            }

            const initialPanels: StoryboardPanelData[] = scenes.map((scene, index) => ({
                id: index,
                scriptText: scene.description,
                imagePrompt: scene.imagePrompt,
                imageUrl: null,
                isGenerating: true,
            }));
            setStoryboardPanels(initialPanels);
            
            // Generate images sequentially to avoid overwhelming the API and to show progress
            for (const panel of initialPanels) {
                try {
                    const imageUrl = await generateImage(panel.imagePrompt);
                    setStoryboardPanels(prevPanels =>
                        prevPanels.map(p =>
                            p.id === panel.id ? { ...p, imageUrl, isGenerating: false } : p
                        )
                    );
                } catch (imgError) {
                    console.error(`Failed to generate image for panel ${panel.id}`, imgError);
                     setStoryboardPanels(prevPanels =>
                        prevPanels.map(p =>
                            p.id === panel.id ? { ...p, isGenerating: false, imageUrl: 'error' } : p
                        )
                    );
                }
            }

        } catch (e) {
            console.error(e);
            setError(e instanceof Error ? e.message : "An unknown error occurred.");
        } finally {
            setIsGenerating(false);
        }
    }, [script]);

    const handleSendMessage = useCallback(async (message: string) => {
        if (!message.trim() || !chatRef.current) return;

        const newUserMessage: ChatMessage = {
            id: Date.now(),
            text: message,
            sender: 'user',
        };
        setChatMessages(prev => [...prev, newUserMessage]);
        setIsChatting(true);
        setError(null);

        try {
            const response = await chatRef.current.sendMessage({ message });
            const botMessage: ChatMessage = {
                id: Date.now() + 1,
                text: response.text,
                sender: 'bot',
            };
            setChatMessages(prev => [...prev, botMessage]);
        } catch (e) {
            console.error(e);
            setError(e instanceof Error ? e.message : "Failed to get response from chat bot.");
            const errorMessage: ChatMessage = {
                 id: Date.now() + 1,
                 text: "Sorry, I couldn't get a response. Please try again.",
                 sender: 'bot',
            };
            setChatMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsChatting(false);
        }
    }, []);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-200 font-sans flex flex-col">
            <header className="bg-slate-900/70 backdrop-blur-lg sticky top-0 z-10 w-full border-b border-slate-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                    <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                        AI Storyboard <span className="text-purple-400">Generator</span>
                    </h1>
                    <ViewSwitcher 
                        currentView={currentView}
                        setCurrentView={setCurrentView}
                    />
                </div>
            </header>
            
            <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8">
                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative mb-4" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                
                {/* FIX: Compare with AppView enum member for type safety. */}
                {currentView === AppView.Storyboard ? (
                    <div className="flex flex-col lg:flex-row gap-8 h-full">
                        <div className="lg:w-1/3 lg:max-w-md flex-shrink-0">
                            <ScriptInput
                                script={script}
                                onScriptChange={setScript}
                                onGenerate={handleGenerateStoryboard}
                                isGenerating={isGenerating}
                            />
                        </div>
                        <div className="lg:w-2/3 flex-grow">
                           <StoryboardDisplay 
                                panels={storyboardPanels} 
                                isGenerating={isGenerating}
                            />
                        </div>
                    </div>
                ) : (
                    <ChatWindow 
                        messages={chatMessages}
                        onSendMessage={handleSendMessage}
                        isChatting={isChatting}
                    />
                )}
            </main>
        </div>
    );
};

export default App;