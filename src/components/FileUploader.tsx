import React, { useRef } from 'react';
import { Upload, FileAudio, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface FileUploaderProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

export const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelect, isProcessing }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith('audio/')) {
        onFileSelect(file);
      } else {
        alert("Please select an audio file.");
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('audio/')) {
      onFileSelect(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={cn(
        "flex flex-col items-center gap-4 p-6 border-2 border-dashed border-neutral-200 rounded-2xl bg-white shadow-sm transition-colors",
        "hover:border-neutral-300 cursor-pointer"
      )}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="audio/*"
        className="hidden"
      />
      
      <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-600">
        <Upload size={24} />
      </div>

      <div className="text-center">
        <h3 className="text-lg font-semibold">Upload Audio</h3>
        <p className="text-sm text-neutral-500">Drag & drop or click to browse</p>
        <p className="text-xs text-neutral-400 mt-1">MP3, WAV, M4A, WEBM (Max 20MB)</p>
      </div>

      {isProcessing && (
        <div className="flex items-center gap-2 text-sm text-neutral-600">
          <Loader2 className="animate-spin" size={16} />
          Transcribing audio...
        </div>
      )}
    </div>
  );
};
