'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getSettings, saveSettings, clearSettings } from '@/lib/settings';
import { AppSettings, AvatarGender, SignLanguage, TranscriptionProvider, AppLocale } from '@/types';
import {
  Settings, Key, Globe, Users, Brain, Save,
  RotateCcw, CheckCircle2, Shield, Eye, EyeOff
} from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [saved, setSaved] = useState(false);
  const [showOpenAI, setShowOpenAI] = useState(false);
  const [showAnthropic, setShowAnthropic] = useState(false);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const handleSave = () => {
    if (!settings) return;
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    clearSettings();
    setSettings(getSettings());
  };

  if (!settings) return null;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          Settings
        </h1>
        <p className="text-slate-400 mt-1">Configure your API keys, language preferences, and avatar settings</p>
      </div>

      <div className="space-y-6">
        {/* API Keys */}
        <Card className="bg-slate-900/50 border-slate-800/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Key className="w-5 h-5 text-violet-400" />
              API Keys
            </CardTitle>
            <CardDescription>
              Your API keys are stored locally in your browser. They are never sent to our servers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                OpenAI API Key
                <Badge variant="outline" className="text-xs text-emerald-400 border-emerald-500/30">Whisper</Badge>
              </label>
              <div className="relative">
                <input
                  type={showOpenAI ? 'text' : 'password'}
                  value={settings.openaiKey}
                  onChange={(e) => setSettings({ ...settings, openaiKey: e.target.value })}
                  placeholder="sk-..."
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm pr-10 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  onClick={() => setShowOpenAI(!showOpenAI)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showOpenAI ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-slate-500">Used for speech-to-text transcription via Whisper API</p>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                Anthropic API Key
                <Badge variant="outline" className="text-xs text-blue-400 border-blue-500/30">Claude</Badge>
              </label>
              <div className="relative">
                <input
                  type={showAnthropic ? 'text' : 'password'}
                  value={settings.anthropicKey}
                  onChange={(e) => setSettings({ ...settings, anthropicKey: e.target.value })}
                  placeholder="sk-ant-..."
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm pr-10 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                <button
                  onClick={() => setShowAnthropic(!showAnthropic)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showAnthropic ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-xs text-slate-500">Used for advanced text processing and translation refinement</p>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
              <Shield className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <p className="text-xs text-slate-400">
                All keys are stored in localStorage only. No data leaves your browser except direct API calls.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Transcription Provider */}
        <Card className="bg-slate-900/50 border-slate-800/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Brain className="w-5 h-5 text-indigo-400" />
              Transcription
            </CardTitle>
            <CardDescription>
              Choose how audio is transcribed to text
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              value={settings.provider}
              onChange={(e) => setSettings({ ...settings, provider: e.target.value as TranscriptionProvider })}
            >
              <option value="demo">🎮 Demo Mode (No API key required)</option>
              <option value="openai">🤖 OpenAI Whisper (Requires API key)</option>
              <option value="anthropic">🧠 Anthropic Claude (Requires API key)</option>
            </Select>
            {settings.provider === 'demo' && (
              <p className="text-xs text-slate-500 mt-2">
                Demo mode uses pre-written transcriptions to showcase the sign language avatar without any API calls.
              </p>
            )}
          </CardContent>
        </Card>

        {/* Language & Sign Language */}
        <Card className="bg-slate-900/50 border-slate-800/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Globe className="w-5 h-5 text-cyan-400" />
              Language
            </CardTitle>
            <CardDescription>
              Set your preferred language and sign language system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select
              label="Interface Language"
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value as AppLocale })}
            >
              <option value="en">🇺🇸 English</option>
              <option value="es">🇲🇽 Español</option>
              <option value="fr">🇫🇷 Français</option>
            </Select>

            <Select
              label="Sign Language"
              value={settings.signLanguage}
              onChange={(e) => setSettings({ ...settings, signLanguage: e.target.value as SignLanguage })}
            >
              <option value="ASL">🇺🇸 American Sign Language (ASL)</option>
              <option value="LSM">🇲🇽 Lengua de Señas Mexicana (LSM)</option>
              <option value="LSF">🇫🇷 Langue des Signes Française (LSF)</option>
            </Select>
          </CardContent>
        </Card>

        {/* Avatar */}
        <Card className="bg-slate-900/50 border-slate-800/50">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-400" />
              Avatar
            </CardTitle>
            <CardDescription>
              Customize the 3D sign language avatar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Select
              label="Avatar Gender"
              value={settings.avatarGender}
              onChange={(e) => setSettings({ ...settings, avatarGender: e.target.value as AvatarGender })}
            >
              <option value="female">👩 Female</option>
              <option value="male">👨 Male</option>
            </Select>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-4">
          <Button onClick={handleSave} variant="glow" className="flex-1">
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Settings
              </>
            )}
          </Button>
          <Button onClick={handleReset} variant="outline">
            <RotateCcw className="w-4 h-4" />
            Reset to Defaults
          </Button>
        </div>
      </div>
    </div>
  );
}
