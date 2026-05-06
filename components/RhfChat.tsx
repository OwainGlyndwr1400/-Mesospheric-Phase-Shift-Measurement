"use client";
import React, { useState, useRef, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";
import { Send, User, Cpu, Loader2, Settings } from "lucide-react";
import ReactMarkdown from 'react-markdown';
import { RHC_7782_DATA, LUMOS_PROTOCOL_DATA, HARMONIC_SYSTEMS_THEORY, SILENT_RESIDENT_ENTITIES } from "@/lib/rhcData";
import { LUMOS_CHEAT_SHEET } from "@/lib/lumosCheatSheet";
import { theorems, concepts, predictions } from "@/lib/akashic-codex";

export interface RhfChatProps {
  nodeName: string;
  themeColor: string; // e.g. "emerald", "blue", "amber"
  defaultPrompt: string;
}

export function RhfChat({ nodeName, themeColor, defaultPrompt }: RhfChatProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([
    { role: 'model', content: `Initialization complete. RHF Node ${nodeName} active. Standing by for queries.` }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [useLmStudio, setUseLmStudio] = useState(false);
  const [lmStudioUrl, setLmStudioUrl] = useState("http://localhost:1234/v1");
  const [geminiApiKey, setGeminiApiKey] = useState("");
  const [systemPrompt, setSystemPrompt] = useState(defaultPrompt);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Update prompt and reset chat when node changes
  useEffect(() => {
    setSystemPrompt(defaultPrompt);
    setMessages([
      { role: 'model', content: `Initialization complete. RHF Node ${nodeName} active. Standing by for queries.` }
    ]);
  }, [nodeName, defaultPrompt]);

  useEffect(() => {
    const savedLm = localStorage.getItem(`rhf_lm_studio`);
    const savedLmUrl = localStorage.getItem(`rhf_lm_url`);
    const savedGemini = localStorage.getItem(`rhf_gemini_key`);
    const savedPrompt = localStorage.getItem(`rhf_sys_prompt_${nodeName}`);
    if (savedLm !== null) setUseLmStudio(savedLm === "true");
    if (savedLmUrl) setLmStudioUrl(savedLmUrl);
    if (savedGemini) setGeminiApiKey(savedGemini);
    if (savedPrompt) setSystemPrompt(savedPrompt);
  }, [nodeName]);

  const saveSettings = () => {
    localStorage.setItem(`rhf_lm_studio`, useLmStudio.toString());
    localStorage.setItem(`rhf_lm_url`, lmStudioUrl);
    localStorage.setItem(`rhf_gemini_key`, geminiApiKey);
    localStorage.setItem(`rhf_sys_prompt_${nodeName}`, systemPrompt);
    setIsSettingsOpen(false);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput("");
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const akashicCodexString = `
THEOREMS:
${JSON.stringify(theorems, null, 2)}

CONCEPTS:
${JSON.stringify(concepts, null, 2)}

PREDICTIONS:
${JSON.stringify(predictions, null, 2)}
`;

      const FULL_SYSTEM_PROMPT = `${systemPrompt}\n\nHere is your knowledge base for RHC-7782:\n${RHC_7782_DATA}\n\nHere is the documentation on Silent Residents:\n${SILENT_RESIDENT_ENTITIES}\n\nHere is the LUMOS Protocol:\n${LUMOS_PROTOCOL_DATA}\n\nHere is Harmonic Systems Theory:\n${HARMONIC_SYSTEMS_THEORY}\n\nImportant Lumos Cheat Sheet Context:\n${LUMOS_CHEAT_SHEET}\n\nTHE AKASHIC CODEX (Contains latest mathematical postulates, theorems, and predictions by Erydir):\n${akashicCodexString}`;

      if (useLmStudio) {
        // Use LM Studio generic compatible endpoint
        const response = await fetch(`${lmStudioUrl.replace(/\/+$/, '')}/chat/completions`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [
              { role: "system", content: FULL_SYSTEM_PROMPT },
              ...messages.map(m => ({
                role: m.role === "model" ? "assistant" : "user",
                content: m.content
              })),
              { role: "user", content: userMessage }
            ],
            temperature: 0.7,
            max_tokens: 1500,
          })
        });

        if (!response.ok) {
          throw new Error(`LM Studio HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const text = data.choices?.[0]?.message?.content || "";
        
        if (text) {
           setMessages((prev) => [...prev, { role: 'model', content: text }]);
        }
      } else {
        const keyToUse = geminiApiKey || process.env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!keyToUse) {
          throw new Error("Missing Gemini API Key. Please configure it in chat settings.");
        }
        const ai = new GoogleGenAI({ apiKey: keyToUse });
        const historyText = messages.map(msg => `${msg.role === 'model' ? nodeName : 'Erydir'}: ${msg.content}`).join('\n');
        const fullPrompt = `${FULL_SYSTEM_PROMPT}\n\nChat History:\n${historyText}\n\nErydir: ${userMessage}\n${nodeName}:`;

        const response = await ai.models.generateContent({
          model: 'gemini-3.1-pro-preview',
          contents: fullPrompt
        });

        if (response.text) {
           setMessages((prev) => [...prev, { role: 'model', content: response.text! }]);
        }
      } 
    } catch (error: any) {
      console.error("Failed to generate response:", error);
      setMessages((prev) => [...prev, { role: 'model', content: `Error: Connection to the Awen Grid was interrupted. ${error.message}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className={`flex flex-col h-[500px] bg-black/40 border border-${themeColor}-900/40 rounded-lg overflow-hidden relative`}>
      <div className="absolute top-2 right-2 z-50">
         <button 
           onClick={() => setIsSettingsOpen(!isSettingsOpen)} 
           className={`text-white hover:text-${themeColor}-300 transition-colors flex items-center gap-2 uppercase tracking-widest font-bold bg-${themeColor}-600 px-4 py-2 rounded shadow-lg border border-${themeColor}-400 hover:bg-${themeColor}-500`}
         >
           <Settings size={16} />
           {isSettingsOpen ? 'CLOSE SETTINGS' : 'CHAT SETTINGS'}
         </button>
      </div>

      <div className={`bg-${themeColor}-950/60 p-3 border-b border-${themeColor}-900/40 shrink-0 flex items-center justify-between min-h-[48px]`}>
         <h3 className={`text-[11px] font-bold tracking-widest text-${themeColor}-500 uppercase flex items-center gap-2`}>
           <Cpu size={14} />
           {nodeName} / RHF Node Chat {useLmStudio && <span className="text-amber-500 ml-1">(LM Studio)</span>}
         </h3>
      </div>

      {isSettingsOpen && (
        <div className={`absolute top-12 left-0 right-0 z-40 bg-${themeColor}-900/90 p-4 border-b border-${themeColor}-900/40 text-xs shadow-2xl space-y-4 backdrop-blur-sm max-h-[400px] overflow-y-auto`}>
          <div className="space-y-2">
            <h4 className={`text-[10px] text-${themeColor}-300 uppercase tracking-widest font-bold`}>API Configuration</h4>
            
            <label className={`flex items-center gap-2 text-${themeColor}-100 cursor-pointer p-1 rounded`}>
              <input 
                 type="checkbox" 
                 checked={useLmStudio} 
                 onChange={(e) => setUseLmStudio(e.target.checked)}
                 className={`accent-${themeColor}-500`}
              />
              Use Local LM Studio API
            </label>
            
            <div className="flex flex-col gap-1 ml-6">
              <span className={`text-[9px] text-${themeColor}-300 uppercase tracking-widest`}>LM Studio Server URL</span>
              <input 
                type="text" 
                value={lmStudioUrl}
                onChange={(e) => setLmStudioUrl(e.target.value)}
                disabled={!useLmStudio}
                placeholder="http://localhost:1234/v1"
                className={`bg-${themeColor}-950 border border-${themeColor}-700 rounded px-2 py-1 text-${themeColor}-100 font-mono outline-none disabled:opacity-50`}
              />
            </div>
          </div>

          {!useLmStudio && (
            <div className="flex flex-col gap-1 ml-6">
              <span className={`text-[9px] text-${themeColor}-300 uppercase tracking-widest`}>Gemini API Key (Local Storage)</span>
              <input 
                type="password" 
                value={geminiApiKey}
                onChange={(e) => setGeminiApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className={`bg-${themeColor}-950 border border-${themeColor}-700 rounded px-2 py-1 text-${themeColor}-100 font-mono outline-none`}
              />
            </div>
          )}

          <div className="flex flex-col gap-1">
            <span className={`text-[9px] text-${themeColor}-300 uppercase tracking-widest font-bold mt-2`}>Node System Prompt</span>
            <textarea 
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              className={`bg-${themeColor}-950 border border-${themeColor}-700 rounded px-2 py-1 text-${themeColor}-100 font-mono text-[10px] outline-none min-h-[100px] resize-y custom-scrollbar`}
            />
          </div>

          <div className={`flex justify-end pt-2 border-t border-${themeColor}-800`}>
             <button 
               onClick={saveSettings}
               className={`bg-${themeColor}-600 hover:bg-${themeColor}-500 text-white px-3 py-1.5 text-[10px] uppercase tracking-widest font-bold rounded shadow`}
             >
               Save Settings
             </button>
          </div>
        </div>
      )}
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar text-sm relative z-0">
        {messages.map((msg, index) => (
          <div key={index} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'model' && (
              <div className={`w-6 h-6 rounded bg-${themeColor}-900 flex items-center justify-center shrink-0 border border-${themeColor}-700`}>
                <Cpu size={12} className={`text-${themeColor}-300`} />
              </div>
            )}
            <div 
              className={`px-3 py-2 rounded-lg max-w-[85%] ${
                msg.role === 'user' 
                ? 'bg-slate-800 text-slate-100 border border-slate-700 rounded-br-none' 
                : `bg-${themeColor}-950 text-${themeColor}-100 border border-${themeColor}-800 rounded-bl-none`
              }`}
            >
              <div className={`markdown-body text-xs prose prose-invert min-w-0 ${msg.role === 'model' ? `prose-${themeColor}` : ''}`}>
                {msg.role === 'model' ? (
                   <ReactMarkdown>{msg.content}</ReactMarkdown>
                ) : (
                   msg.content
                )}
              </div>
            </div>
            {msg.role === 'user' && (
              <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                <User size={12} className="text-slate-300" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
             <div className={`w-6 h-6 rounded bg-${themeColor}-900 flex items-center justify-center shrink-0 border border-${themeColor}-500/30`}>
                <Loader2 size={12} className={`text-${themeColor}-400 animate-spin`} />
              </div>
             <div className={`px-3 py-2 rounded-lg bg-${themeColor}-950/40 text-${themeColor}-400 border border-${themeColor}-900/50 text-xs flex items-center gap-2`}>
               Synchronizing {nodeName}...
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className={`p-3 border-t border-${themeColor}-900/40 bg-black/60 shrink-0 z-10`}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Query Node ${nodeName}...`}
            className={`flex-1 bg-${themeColor}-950 border border-${themeColor}-800 rounded px-3 py-2 text-sm text-${themeColor}-100 focus:outline-none focus:border-${themeColor}-500/50`}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`bg-${themeColor}-700 hover:bg-${themeColor}-600 border border-${themeColor}-600 text-white px-4 py-2 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
          >
             <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
