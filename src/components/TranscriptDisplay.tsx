import React from 'react';
import ReactMarkdown from 'react-markdown';
import { FileText, Copy, Check, Loader2 } from 'lucide-react';
import { useState } from 'react';

interface TranscriptDisplayProps {
  transcript: string;
  minutes: string;
  isGeneratingMinutes?: boolean;
}

export const TranscriptDisplay: React.FC<TranscriptDisplayProps> = ({ transcript, minutes, isGeneratingMinutes }) => {
  const [copied, setCopied] = useState<'transcript' | 'minutes' | null>(null);

  const handleCopy = (text: string, type: 'transcript' | 'minutes') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-7xl mx-auto mt-8">
      {/* Transcript Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="text-neutral-500" size={20} />
            <h3 className="text-lg font-semibold">Transcript</h3>
          </div>
          <button
            onClick={() => handleCopy(transcript, 'transcript')}
            className="text-sm flex items-center gap-1.5 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            {copied === 'transcript' ? <Check size={14} /> : <Copy size={14} />}
            {copied === 'transcript' ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 h-[600px] overflow-y-auto shadow-sm">
          <div className="whitespace-pre-wrap text-neutral-700 leading-relaxed font-sans text-sm">
            {transcript}
          </div>
        </div>
      </div>

      {/* Minutes Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="text-emerald-600" size={20} />
            <h3 className="text-lg font-semibold">Meeting Minutes</h3>
          </div>
          <button
            onClick={() => handleCopy(minutes, 'minutes')}
            className="text-sm flex items-center gap-1.5 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            {copied === 'minutes' ? <Check size={14} /> : <Copy size={14} />}
            {copied === 'minutes' ? 'Copied' : 'Copy'}
          </button>
        </div>
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 h-[600px] overflow-y-auto shadow-sm relative">
          {isGeneratingMinutes ? (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-[1px] flex flex-col items-center justify-center gap-3 z-10">
              <Loader2 className="animate-spin text-emerald-600" size={32} />
              <p className="text-sm font-medium text-neutral-600">Generating minutes...</p>
            </div>
          ) : null}
          <div className="markdown-body">
            <ReactMarkdown>{minutes}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
};
