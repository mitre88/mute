'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { SignSequence, AvatarGender } from '@/types';
import { Hand, Loader2 } from 'lucide-react';

const SignAvatar = dynamic(() => import('./SignAvatar'), {
  ssr: false,
  loading: () => <AvatarLoading />,
});

function AvatarLoading() {
  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 flex flex-col items-center justify-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-violet-500/20 flex items-center justify-center animate-pulse">
        <Hand className="w-8 h-8 text-violet-400" />
      </div>
      <div className="flex items-center gap-2 text-slate-400 text-sm">
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading 3D Avatar...
      </div>
    </div>
  );
}

interface AvatarWrapperProps {
  sequences: SignSequence[];
  gender: AvatarGender;
  isPlaying: boolean;
  onSequenceChange?: (index: number) => void;
  speed?: number;
}

export default function AvatarWrapper(props: AvatarWrapperProps) {
  return (
    <Suspense fallback={<AvatarLoading />}>
      <SignAvatar {...props} />
    </Suspense>
  );
}
