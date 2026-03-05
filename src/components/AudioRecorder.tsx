import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface AudioRecorderProps {
  onRecordingComplete: (blob: Blob) => void;
  isProcessing: boolean;
}

export const AudioRecorder: React.FC<AudioRecorderProps> = ({ onRecordingComplete, isProcessing }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setDuration(0);
      timerRef.current = window.setInterval(() => {
        setDuration(prev => prev + 1);
      }, 1000);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6 border-2 border-dashed border-neutral-200 rounded-2xl bg-white shadow-sm">
      <div className="text-center">
        <h3 className="text-lg font-semibold">Record Meeting</h3>
        <p className="text-sm text-neutral-500">Record your meeting directly from your browser</p>
      </div>

      <div className="flex items-center gap-6">
        {!isRecording ? (
          <button
            onClick={startRecording}
            disabled={isProcessing}
            className={cn(
              "w-16 h-16 rounded-full flex items-center justify-center transition-all",
              "bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-red-500/20",
              "disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            <Mic size={28} />
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="w-16 h-16 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white flex items-center justify-center transition-all shadow-lg"
          >
            <Square size={28} />
          </button>
        )}

        {isRecording && (
          <div className="flex flex-col">
            <span className="text-2xl font-mono font-medium tabular-nums">
              {formatDuration(duration)}
            </span>
            <span className="text-xs text-red-500 animate-pulse font-semibold uppercase tracking-wider">
              Recording...
            </span>
          </div>
        )}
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
