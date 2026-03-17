'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select } from '@/components/ui/select';
import VideoRecorder from '@/components/video/VideoRecorder';
import VideoPlayer from '@/components/video/VideoPlayer';
import AvatarWrapper from '@/components/avatar/AvatarWrapper';
import TranscriptionPanel from '@/components/TranscriptionPanel';
import { transcribeAudio, extractAudioFromVideo } from '@/lib/transcription';
import { textToSignSequences } from '@/lib/sign-language-dictionary';
import { getSettings } from '@/lib/settings';
import { SignSequence, TranscriptionResult, AvatarGender, SignLanguage } from '@/types';
import {
  Hand, Play, Pause, RotateCcw, Users, Sparkles,
  AlertCircle, Loader2, Type
} from 'lucide-react';

export default function AppPage() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [transcription, setTranscription] = useState<TranscriptionResult | null>(null);
  const [sequences, setSequences] = useState<SignSequence[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [avatarGender, setAvatarGender] = useState<AvatarGender>('female');
  const [signLanguage, setSignLanguage] = useState<SignLanguage>('ASL');
  const [currentSeqIndex, setCurrentSeqIndex] = useState(0);
  const [textInput, setTextInput] = useState('');
  const [mode, setMode] = useState<'record' | 'text'>('record');

  // Load settings
  useEffect(() => {
    const settings = getSettings();
    setAvatarGender(settings.avatarGender);
    setSignLanguage(settings.signLanguage);
  }, []);

  const processMedia = useCallback(async (blob: Blob) => {
    setIsProcessing(true);
    setError(null);

    try {
      // Extract audio if it's a video
      let audioBlob = blob;
      if (blob.type.startsWith('video/')) {
        try {
          audioBlob = await extractAudioFromVideo(blob);
        } catch {
          // Use original blob if extraction fails
        }
      }

      // Transcribe
      const result = await transcribeAudio(audioBlob);
      setTranscription(result);

      // Convert to sign sequences
      const signs = textToSignSequences(result.text, signLanguage);
      setSequences(signs);
      setCurrentSeqIndex(0);

      // Auto-play avatar
      setIsPlaying(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Processing failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  }, [signLanguage]);

  const handleRecordingComplete = useCallback((blob: Blob) => {
    const url = URL.createObjectURL(blob);
    setVideoUrl(url);
    processMedia(blob);
  }, [processMedia]);

  const handleFileUpload = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    processMedia(file);
  }, [processMedia]);

  const handleTextSubmit = useCallback(() => {
    if (!textInput.trim()) return;
    setTranscription({
      text: textInput.trim(),
      language: 'en',
      segments: [{ text: textInput.trim(), start: 0, end: 5 }],
    });
    const signs = textToSignSequences(textInput.trim(), signLanguage);
    setSequences(signs);
    setCurrentSeqIndex(0);
    setIsPlaying(true);
  }, [textInput, signLanguage]);

  const handleReset = useCallback(() => {
    setVideoUrl(null);
    setTranscription(null);
    setSequences([]);
    setIsPlaying(false);
    setError(null);
    setCurrentSeqIndex(0);
    setTextInput('');
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
              <Hand className="w-5 h-5 text-white" />
            </div>
            Sign Language Translator
          </h1>
          <p className="text-slate-400 mt-1">Record, upload, or type text to translate into sign language</p>
        </div>

        <div className="flex items-center gap-3">
          <Select
            value={avatarGender}
            onChange={(e) => setAvatarGender(e.target.value as AvatarGender)}
          >
            <option value="female">👩 Female Avatar</option>
            <option value="male">👨 Male Avatar</option>
          </Select>

          <Select
            value={signLanguage}
            onChange={(e) => setSignLanguage(e.target.value as SignLanguage)}
          >
            <option value="ASL">🇺🇸 ASL</option>
            <option value="LSM">🇲🇽 LSM</option>
            <option value="LSF">🇫🇷 LSF</option>
          </Select>
        </div>
      </div>

      {/* Mode switcher */}
      <div className="flex items-center gap-2 mb-6">
        <Button
          variant={mode === 'record' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setMode('record')}
        >
          <Users className="w-4 h-4" />
          Record / Upload
        </Button>
        <Button
          variant={mode === 'text' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setMode('text')}
        >
          <Type className="w-4 h-4" />
          Text Input
        </Button>
        {(transcription || videoUrl) && (
          <Button variant="ghost" size="sm" onClick={handleReset} className="ml-auto text-slate-400">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-red-300 text-sm font-medium">Error</p>
            <p className="text-red-400/80 text-sm mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Main content grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Input */}
        <div className="space-y-6">
          {mode === 'record' ? (
            <>
              {videoUrl ? (
                <div className="rounded-2xl border border-slate-800/50 bg-slate-900/30 p-5">
                  <VideoPlayer
                    src={videoUrl}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-800/50 bg-slate-900/30 p-5">
                  <VideoRecorder
                    onRecordingComplete={handleRecordingComplete}
                    onFileUpload={handleFileUpload}
                  />
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-800/50 bg-slate-900/30 p-5 space-y-4">
              <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                <Type className="w-4 h-4 text-violet-400" />
                Type text to translate
              </h3>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Type any text here to see it translated to sign language..."
                className="w-full h-32 bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/50"
              />
              <div className="flex gap-3">
                <Button onClick={handleTextSubmit} variant="glow" className="flex-1" disabled={!textInput.trim()}>
                  <Sparkles className="w-4 h-4" />
                  Translate to Sign Language
                </Button>
                {/* Quick demo phrases */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTextInput('Hello, thank you for learning sign language. We need more people who understand.');
                    setTimeout(() => {
                      const signs = textToSignSequences('Hello, thank you for learning sign language. We need more people who understand.', signLanguage);
                      setTranscription({
                        text: 'Hello, thank you for learning sign language. We need more people who understand.',
                        language: 'en',
                        segments: [{ text: 'Hello, thank you for learning sign language. We need more people who understand.', start: 0, end: 5 }],
                      });
                      setSequences(signs);
                      setCurrentSeqIndex(0);
                      setIsPlaying(true);
                    }, 100);
                  }}
                >
                  Demo
                </Button>
              </div>
            </div>
          )}

          {/* Processing indicator */}
          {isProcessing && (
            <div className="rounded-2xl border border-violet-500/20 bg-violet-500/5 p-5 flex items-center gap-4">
              <Loader2 className="w-6 h-6 text-violet-400 animate-spin" />
              <div>
                <p className="text-violet-300 text-sm font-medium">Processing audio...</p>
                <p className="text-violet-400/60 text-xs mt-1">Transcribing and converting to sign language</p>
              </div>
            </div>
          )}

          {/* Transcription panel */}
          <TranscriptionPanel
            transcription={transcription}
            sequences={sequences}
            currentSequenceIndex={currentSeqIndex}
            isProcessing={isProcessing}
          />
        </div>

        {/* Right: Avatar */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800/50 bg-slate-900/30 overflow-hidden">
            <div className="p-4 border-b border-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-violet-400" />
                <span className="text-sm font-semibold text-slate-300">
                  {avatarGender === 'female' ? '👩' : '👨'} Sign Language Avatar
                </span>
                <Badge variant="outline" className="text-xs text-violet-400 border-violet-500/30">
                  {signLanguage}
                </Badge>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant={isPlaying ? 'default' : 'glow'}
                  size="sm"
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={sequences.length === 0}
                >
                  {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {isPlaying ? 'Pause' : 'Play'}
                </Button>
              </div>
            </div>
            <div className="h-[500px]">
              <AvatarWrapper
                sequences={sequences}
                gender={avatarGender}
                isPlaying={isPlaying}
                onSequenceChange={setCurrentSeqIndex}
              />
            </div>
          </div>

          {/* Current sign info */}
          {sequences.length > 0 && currentSeqIndex < sequences.length && (
            <div className="rounded-2xl border border-slate-800/50 bg-slate-900/30 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">Current Sign</p>
                  <p className="text-lg font-bold text-white">
                    {sequences[currentSeqIndex]?.isFingerspell
                      ? `✋ ${sequences[currentSeqIndex]?.letter?.toUpperCase()}`
                      : sequences[currentSeqIndex]?.gloss}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Progress</p>
                  <p className="text-sm font-medium text-violet-400">
                    {currentSeqIndex + 1} / {sequences.length}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="text-sm font-medium text-indigo-400 capitalize">
                    {sequences[currentSeqIndex]?.location}
                  </p>
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-3 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full transition-all duration-300"
                  style={{ width: `${((currentSeqIndex + 1) / sequences.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
