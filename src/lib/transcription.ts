'use client';

import { TranscriptionResult, TranscriptionProvider } from '@/types';
import { getSettings } from './settings';

const DEMO_TRANSCRIPTIONS = [
  "Hello, welcome to Mute. This is a demo of our sign language translation system.",
  "We believe everyone deserves to communicate freely, regardless of hearing ability.",
  "Sign language is beautiful. It connects people across different communities around the world.",
  "Thank you for trying our application. We hope you find it helpful and easy to use.",
  "Learning sign language can help you understand and connect with the deaf community.",
];

export async function transcribeAudio(audioBlob: Blob, provider?: TranscriptionProvider): Promise<TranscriptionResult> {
  const settings = getSettings();
  const activeProvider = provider || settings.provider;

  if (activeProvider === 'demo') {
    return getDemoTranscription();
  }

  if (activeProvider === 'openai') {
    return transcribeWithOpenAI(audioBlob, settings.openaiKey);
  }

  if (activeProvider === 'anthropic') {
    // Anthropic doesn't do audio transcription directly, so we'll use a demo fallback
    // In production, you'd pair this with Whisper or another audio API
    return getDemoTranscription();
  }

  return getDemoTranscription();
}

async function transcribeWithOpenAI(audioBlob: Blob, apiKey: string): Promise<TranscriptionResult> {
  if (!apiKey) {
    throw new Error('OpenAI API key is required for transcription. Please add your key in Settings.');
  }

  const formData = new FormData();
  formData.append('file', audioBlob, 'audio.webm');
  formData.append('model', 'whisper-1');
  formData.append('response_format', 'verbose_json');
  formData.append('timestamp_granularities[]', 'word');
  formData.append('timestamp_granularities[]', 'segment');

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
    },
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error?.message || `OpenAI API error: ${response.status}`);
  }

  const data = await response.json();

  return {
    text: data.text,
    language: data.language || 'en',
    segments: (data.segments || []).map((seg: { text: string; start: number; end: number; words?: { word: string; start: number; end: number }[] }) => ({
      text: seg.text,
      start: seg.start,
      end: seg.end,
      words: seg.words?.map((w: { word: string; start: number; end: number }) => ({
        word: w.word,
        start: w.start,
        end: w.end,
      })),
    })),
  };
}

function getDemoTranscription(): TranscriptionResult {
  const text = DEMO_TRANSCRIPTIONS[Math.floor(Math.random() * DEMO_TRANSCRIPTIONS.length)];
  const words = text.split(' ');
  const wordsPerSecond = 2.5;

  return {
    text,
    language: 'en',
    segments: [{
      text,
      start: 0,
      end: words.length / wordsPerSecond,
      words: words.map((word, i) => ({
        word,
        start: i / wordsPerSecond,
        end: (i + 1) / wordsPerSecond,
      })),
    }],
  };
}

export async function extractAudioFromVideo(videoBlob: Blob): Promise<Blob> {
  // Create a video element and extract audio via AudioContext
  return new Promise((resolve, reject) => {
    const video = document.createElement('video');
    const url = URL.createObjectURL(videoBlob);
    video.src = url;
    video.muted = true;

    video.onloadedmetadata = async () => {
      try {
        const audioContext = new AudioContext();
        const response = await fetch(url);
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);

        // Convert to WAV
        const wavBlob = audioBufferToWav(audioBuffer);
        URL.revokeObjectURL(url);
        resolve(wavBlob);
      } catch (err) {
        URL.revokeObjectURL(url);
        // Fallback: just pass the original blob
        resolve(videoBlob);
      }
    };

    video.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to load video'));
    };
  });
}

function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = 1; // mono
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;
  const channelData = buffer.getChannelData(0);
  const dataLength = channelData.length * (bitDepth / 8);
  const headerLength = 44;
  const totalLength = headerLength + dataLength;
  const arrayBuffer = new ArrayBuffer(totalLength);
  const view = new DataView(arrayBuffer);

  // WAV header
  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, totalLength - 8, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, format, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * (bitDepth / 8), true);
  view.setUint16(32, numChannels * (bitDepth / 8), true);
  view.setUint16(34, bitDepth, true);
  writeString(36, 'data');
  view.setUint32(40, dataLength, true);

  // Write samples
  let offset = 44;
  for (let i = 0; i < channelData.length; i++) {
    const sample = Math.max(-1, Math.min(1, channelData[i]));
    view.setInt16(offset, sample * 0x7FFF, true);
    offset += 2;
  }

  return new Blob([arrayBuffer], { type: 'audio/wav' });
}
