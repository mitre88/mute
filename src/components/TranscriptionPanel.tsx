'use client';

import React from 'react';
import { TranscriptionResult, SignSequence } from '@/types';
import { Badge } from '@/components/ui/badge';
import { FileText, Hand, Volume2 } from 'lucide-react';

interface TranscriptionPanelProps {
  transcription: TranscriptionResult | null;
  sequences: SignSequence[];
  currentSequenceIndex: number;
  isProcessing: boolean;
}

export default function TranscriptionPanel({
  transcription,
  sequences,
  currentSequenceIndex,
  isProcessing,
}: TranscriptionPanelProps) {
  return (
    <div className="space-y-4">
      {/* Transcription */}
      <div className="rounded-2xl border border-slate-800/50 bg-slate-900/50 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Volume2 className="w-4 h-4 text-violet-400" />
          <h3 className="text-sm font-semibold text-slate-300">Transcription</h3>
          {isProcessing && (
            <Badge variant="secondary" className="text-xs animate-pulse">Processing...</Badge>
          )}
        </div>
        {transcription ? (
          <p className="text-slate-200 leading-relaxed">{transcription.text}</p>
        ) : (
          <p className="text-slate-500 text-sm italic">
            Record or upload a video to see the transcription here...
          </p>
        )}
      </div>

      {/* Sign Sequence */}
      <div className="rounded-2xl border border-slate-800/50 bg-slate-900/50 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Hand className="w-4 h-4 text-indigo-400" />
          <h3 className="text-sm font-semibold text-slate-300">Sign Sequence</h3>
          {sequences.length > 0 && (
            <Badge variant="outline" className="text-xs text-violet-400 border-violet-500/30">
              {sequences.length} signs
            </Badge>
          )}
        </div>
        {sequences.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {sequences.map((seq, i) => (
              <span
                key={`${seq.gloss}-${i}`}
                className={`
                  inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200
                  ${i === currentSequenceIndex
                    ? 'bg-violet-500/30 text-violet-200 border border-violet-500/40 scale-110 shadow-lg shadow-violet-500/20'
                    : i < currentSequenceIndex
                      ? 'bg-slate-800/50 text-slate-500'
                      : 'bg-slate-800/30 text-slate-400 border border-slate-700/30'
                  }
                  ${seq.isFingerspell ? 'font-mono' : ''}
                `}
              >
                {seq.isFingerspell ? `✋${seq.letter?.toUpperCase()}` : seq.gloss}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-sm italic">
            Sign language sequence will appear here after transcription...
          </p>
        )}
      </div>

      {/* Dictionary info */}
      {sequences.length > 0 && (
        <div className="rounded-2xl border border-slate-800/50 bg-slate-900/50 p-5">
          <div className="flex items-center gap-2 mb-3">
            <FileText className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-slate-300">Translation Details</h3>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{sequences.filter(s => !s.isFingerspell).length}</div>
              <div className="text-xs text-slate-400">Dictionary Signs</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{sequences.filter(s => s.isFingerspell).length}</div>
              <div className="text-xs text-slate-400">Fingerspelled</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {(sequences.reduce((acc, s) => acc + s.duration, 0)).toFixed(1)}s
              </div>
              <div className="text-xs text-slate-400">Total Duration</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
