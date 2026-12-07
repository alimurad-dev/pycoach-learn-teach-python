import React, { useState } from 'react';
import { DailyContent } from '../types';
import { Copy, Facebook, Image, Send } from 'lucide-react';

interface SocialCreatorProps {
  content: DailyContent;
}

export const SocialCreator: React.FC<SocialCreatorProps> = ({ content }) => {
  const [postText, setPostText] = useState(`${content.socialPost.headline}\n\n${content.socialPost.body}\n\n🧠 Q: ${content.socialPost.engagementQuestion}\n\n${content.socialPost.hashtags.join(' ')}`);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(postText);
    alert("Post copied to clipboard!");
  };

  return (
    <div className="h-[calc(100vh-8rem)] grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Editor */}
      <div className="flex flex-col bg-dark-800 rounded-xl border border-dark-900 shadow-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <span className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-xs">1</span>
          Edit Your Post
        </h3>
        <div className="flex-1 flex flex-col gap-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Caption</label>
            <textarea 
              className="w-full h-64 bg-dark-900 border border-dark-700 rounded-lg p-4 text-slate-300 focus:outline-none focus:border-blue-500 transition-colors resize-none font-sans"
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
            />
          </div>
          
          <div className="bg-dark-900 border border-dark-700 rounded-lg p-4">
            <h4 className="text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
              <Image className="w-4 h-4 text-purple-400" />
              Image Idea
            </h4>
            <p className="text-sm text-slate-500 italic">{content.socialPost.imagePrompt}</p>
          </div>

          <div className="mt-auto flex justify-end">
             <button onClick={handleCopy} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium transition-colors">
               <Copy className="w-4 h-4" />
               Copy Text
             </button>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="flex flex-col">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
           <span className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-xs">2</span>
           Facebook Preview
        </h3>
        
        <div className="flex-1 flex items-start justify-center bg-[#18191a] p-4 rounded-xl border border-dark-900 overflow-y-auto">
          <div className="w-full max-w-md bg-[#242526] rounded-lg shadow-md border border-[#3e4042]">
            {/* FB Header */}
            <div className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500"></div>
              <div>
                <h4 className="text-[#e4e6eb] font-semibold text-[15px]">Python Coach</h4>
                <div className="flex items-center gap-1 text-[#b0b3b8] text-xs">
                  <span>Just now</span>
                  <span>•</span>
                  <Facebook className="w-3 h-3" />
                </div>
              </div>
            </div>

            {/* FB Body */}
            <div className="px-4 pb-2 text-[#e4e6eb] text-[15px] whitespace-pre-wrap leading-normal">
              {postText}
            </div>

            {/* FB Image Placeholder */}
            <div className="h-64 w-full bg-[#3a3b3c] flex flex-col items-center justify-center gap-2 text-[#b0b3b8]">
              <Image className="w-12 h-12 opacity-50" />
              <span className="text-sm font-medium">Image Placeholder</span>
            </div>

            {/* FB Footer */}
            <div className="px-4 py-2 border-t border-[#3e4042]">
               <div className="flex justify-between items-center">
                 <div className="flex items-center gap-1 text-[#b0b3b8] text-sm">👍 😮 You and 48 others</div>
                 <div className="text-[#b0b3b8] text-sm">12 Comments</div>
               </div>
               <div className="mt-3 pt-1 border-t border-[#3e4042] flex justify-between">
                 <button className="flex-1 py-2 hover:bg-[#3a3b3c] rounded text-[#b0b3b8] font-medium flex items-center justify-center gap-2"><span className="text-lg">👍</span> Like</button>
                 <button className="flex-1 py-2 hover:bg-[#3a3b3c] rounded text-[#b0b3b8] font-medium flex items-center justify-center gap-2"><span className="text-lg">💬</span> Comment</button>
                 <button className="flex-1 py-2 hover:bg-[#3a3b3c] rounded text-[#b0b3b8] font-medium flex items-center justify-center gap-2"><span className="text-lg">↪️</span> Share</button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};