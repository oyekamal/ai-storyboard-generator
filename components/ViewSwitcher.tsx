
import React from 'react';
// FIX: Import AppView as a value to use its enum members.
import { AppView } from '../types';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { ChatBubbleIcon } from './icons/ChatBubbleIcon';

interface ViewSwitcherProps {
    currentView: AppView;
    setCurrentView: (view: AppView) => void;
}

const ViewSwitcher: React.FC<ViewSwitcherProps> = ({ currentView, setCurrentView }) => {
    const commonClasses = "flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors";
    const activeClasses = "bg-purple-600 text-white";
    const inactiveClasses = "text-slate-400 hover:bg-slate-700 hover:text-slate-200";

    return (
        <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
            <button 
                // FIX: Use AppView enum member instead of a string literal.
                onClick={() => setCurrentView(AppView.Storyboard)}
                // FIX: Compare with AppView enum member instead of a string literal.
                className={`${commonClasses} ${currentView === AppView.Storyboard ? activeClasses : inactiveClasses}`}
            >
                <BookOpenIcon className="w-5 h-5" />
                Storyboard
            </button>
            <button 
                // FIX: Use AppView enum member instead of a string literal.
                onClick={() => setCurrentView(AppView.Chat)}
                // FIX: Compare with AppView enum member instead of a string literal.
                className={`${commonClasses} ${currentView === AppView.Chat ? activeClasses : inactiveClasses}`}
            >
                <ChatBubbleIcon className="w-5 h-5" />
                Chat
            </button>
        </div>
    );
};

export default ViewSwitcher;