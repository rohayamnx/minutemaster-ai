import { useState } from 'react';
import { AudioRecorder } from './components/AudioRecorder';
import { FileUploader } from './components/FileUploader';
import { TranscriptDisplay } from './components/TranscriptDisplay';
import { transcribeAudio, generateMinutes } from './services/gemini';
import { Sparkles, Wand2, Settings2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [transcript, setTranscript] = useState<string>('');
  const [minutes, setMinutes] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isGeneratingMinutes, setIsGeneratingMinutes] = useState(false);
  const [customPrompt, setCustomPrompt] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  const handleAudioData = async (blob: Blob) => {
    setIsProcessing(true);
    try {
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = (reader.result as string).split(',')[1];
        const result = await transcribeAudio(base64data, blob.type);
        setTranscript(result || 'Transcription failed.');
        
        // Auto-generate minutes with default prompt after transcription
        setIsGeneratingMinutes(true);
        const minutesResult = await generateMinutes(result || '', customPrompt);
        setMinutes(minutesResult || 'Minutes generation failed.');
        setIsGeneratingMinutes(false);
      };
    } catch (error) {
      console.error('Error processing audio:', error);
      alert('Error transcribing audio. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRegenerateMinutes = async () => {
    if (!transcript) return;
    setIsGeneratingMinutes(true);
    try {
      const result = await generateMinutes(transcript, customPrompt);
      setMinutes(result || 'Minutes generation failed.');
    } catch (error) {
      console.error('Error generating minutes:', error);
      alert('Error generating minutes. Please try again.');
    } finally {
      setIsGeneratingMinutes(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-neutral-900 rounded-lg flex items-center justify-center text-white">
              <Sparkles size={18} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">MinuteMaster AI</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 hover:bg-neutral-100 rounded-full transition-colors text-neutral-600"
            >
              <Settings2 size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-12">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-neutral-900 mb-4 tracking-tight">
            Meeting Minutes, <span className="text-emerald-600">Automated.</span>
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Turn your audio recordings into accurate transcripts and professional meeting minutes in seconds.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          <AudioRecorder onRecordingComplete={handleAudioData} isProcessing={isProcessing} />
          <FileUploader onFileSelect={handleAudioData} isProcessing={isProcessing} />
        </div>

        {/* Custom Prompt Settings */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="max-w-4xl mx-auto mb-12 overflow-hidden"
            >
              <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  Custom Minutes Format / Instructions
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="e.g., Format as a formal corporate report. Focus on action items and deadlines. Use a bulleted list for key points."
                  className="w-full h-32 p-4 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all text-sm resize-none"
                />
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={handleRegenerateMinutes}
                    disabled={!transcript || isGeneratingMinutes}
                    className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all disabled:opacity-50"
                  >
                    {isGeneratingMinutes ? <Loader2 className="animate-spin" size={16} /> : <Wand2 size={16} />}
                    Regenerate Minutes
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        {transcript && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <TranscriptDisplay 
              transcript={transcript} 
              minutes={minutes} 
              isGeneratingMinutes={isGeneratingMinutes} 
            />
          </motion.div>
        )}
      </main>
    </div>
  );
}
