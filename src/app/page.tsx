'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Hand, Video, Brain, Globe, Users, Zap,
  ArrowRight, Sparkles, Shield, Mic,
  Languages, Eye, ChevronRight
} from 'lucide-react';

const features = [
  {
    icon: Video,
    title: "Video Input",
    description: "Upload video files or record directly from your webcam and microphone in real-time.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Brain,
    title: "AI Transcription",
    description: "Powered by OpenAI Whisper for accurate speech-to-text conversion in multiple languages.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Hand,
    title: "Sign Language Translation",
    description: "Converts transcribed text to sign language sequences with fingerspelling for unknown words.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Users,
    title: "3D Avatars",
    description: "Choose between male and female avatars performing sign language with smooth animations.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Zap,
    title: "Real-time Mode",
    description: "Live transcription and avatar signing as your video plays — no waiting required.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Globe,
    title: "Multi-language",
    description: "Supporting English (ASL), Spanish (LSM), and French (LSF) sign language systems.",
    color: "from-indigo-500 to-blue-500",
  },
];

const stats = [
  { value: "3", label: "Sign Languages" },
  { value: "100+", label: "Sign Dictionary" },
  { value: "26", label: "Fingerspelling" },
  { value: "2", label: "3D Avatars" },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-[128px]" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-[128px]" />
      </div>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm border border-violet-500/20 bg-violet-500/10 text-violet-300">
            <Sparkles className="w-3.5 h-3.5 mr-1.5" />
            AI-Powered Accessibility
          </Badge>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            <span className="text-white">Breaking </span>
            <span className="gradient-text">Sound Barriers</span>
            <span className="text-white"> with AI</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Transform any video&apos;s audio into beautiful sign language performed by 3D avatars.
            Making communication accessible for everyone, everywhere.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/app">
              <Button variant="glow" size="xl" className="group">
                <Hand className="w-5 h-5" />
                Start Translating
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/app">
              <Button variant="outline" size="xl">
                <Eye className="w-5 h-5" />
                Try Demo Mode
              </Button>
            </Link>
          </div>

          {/* Demo badge */}
          <p className="mt-6 text-sm text-slate-500 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4" />
            No API keys required for demo mode. Your keys stay in your browser.
          </p>
        </div>

        {/* Floating avatar preview */}
        <div className="mt-20 relative max-w-3xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-slate-800/50 bg-gradient-to-b from-slate-900 to-slate-950 shadow-2xl shadow-violet-500/5 animate-pulse-glow">
            <div className="aspect-[16/9] flex items-center justify-center p-8">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center animate-float">
                  <Hand className="w-10 h-10 text-violet-400" />
                </div>
                <h3 className="text-xl font-semibold text-white">3D Sign Language Avatar</h3>
                <p className="text-slate-400 text-sm max-w-md">
                  Interactive 3D avatar with real-time bone animations, fingerspelling, and smooth gesture transitions
                </p>
                <div className="flex items-center justify-center gap-3">
                  <Badge variant="outline" className="text-violet-400 border-violet-500/30">Three.js</Badge>
                  <Badge variant="outline" className="text-indigo-400 border-indigo-500/30">React Three Fiber</Badge>
                  <Badge variant="outline" className="text-purple-400 border-purple-500/30">Real-time</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative border-y border-slate-800/50 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text">{value}</div>
                <div className="text-sm text-slate-400 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 border border-violet-500/20 bg-violet-500/10 text-violet-300">
            Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A complete solution for translating speech to sign language, powered by cutting-edge AI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, description, color }) => (
            <Card key={title} className="bg-slate-900/50 border-slate-800/50 hover:border-slate-700/50 transition-all duration-300 group hover:shadow-lg hover:shadow-violet-500/5">
              <CardContent className="p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 border border-violet-500/20 bg-violet-500/10 text-violet-300">
            How It Works
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Three Simple Steps
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "01", icon: Mic, title: "Record or Upload", desc: "Record from your webcam/mic or upload any video file with audio." },
            { step: "02", icon: Languages, title: "AI Transcribes", desc: "OpenAI Whisper transcribes the audio to text with word-level timestamps." },
            { step: "03", icon: Hand, title: "Avatar Signs", desc: "Our 3D avatar performs the sign language translation in real-time." },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div key={step} className="relative text-center group">
              <div className="text-6xl font-black text-slate-800/50 mb-4">{step}</div>
              <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 flex items-center justify-center mb-4 border border-violet-500/20">
                <Icon className="w-7 h-7 text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
              <p className="text-slate-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="relative rounded-3xl overflow-hidden border border-violet-500/20 bg-gradient-to-br from-violet-950/50 to-indigo-950/50 p-12 text-center">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/5 to-indigo-500/5" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Bridge the Communication Gap?
            </h2>
            <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
              Start translating speech to sign language today. Free demo mode available.
            </p>
            <Link href="/app">
              <Button variant="glow" size="xl" className="group">
                Get Started Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Hand className="w-5 h-5 text-violet-400" />
            <span className="font-semibold text-slate-300">Mute</span>
          </div>
          <p className="text-sm text-slate-500">
            Making communication accessible for everyone. Built with ❤️ and AI.
          </p>
        </div>
      </footer>
    </div>
  );
}
