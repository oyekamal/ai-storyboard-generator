
export interface StoryboardPanelData {
  id: number;
  scriptText: string;
  imagePrompt: string;
  imageUrl: string | null;
  isGenerating: boolean;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
}

export enum AppView {
  Storyboard = 'storyboard',
  Chat = 'chat',
}
