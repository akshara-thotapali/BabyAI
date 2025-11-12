
"use client";

import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square, Upload, Wand2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { analyzeCry, CryAnalysisOutput } from '@/ai/flows/cry-analysis-for-cause';
import { useToast } from '@/hooks/use-toast';
import { AnalysisResult } from './analysis-result';

export function AudioRecorder() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<CryAnalysisOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  const resetState = () => {
    setIsRecording(false);
    setAudioURL(null);
    setAudioFile(null);
    setAnalysis(null);
    
    // Stop any existing media tracks to release the microphone
    if (mediaRecorderRef.current && mediaRecorderRef.current.stream) {
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
    
    mediaRecorderRef.current = null;
    audioChunksRef.current = [];
  };

  const handleStartRecording = async () => {
    resetState();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioURL(url);
        // Clean up the stream tracks
        stream.getTracks().forEach(track => track.stop());
        audioChunksRef.current = [];
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to get user media', err);
      toast({
        variant: "destructive",
        title: "Microphone access denied",
        description: "Please allow microphone access in your browser settings to record audio.",
      });
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      resetState();
      setAudioFile(file);
      const url = URL.createObjectURL(file);
      setAudioURL(url);
    }
  };

  const handleAnalyze = async () => {
    let blob: Blob | null = null;

    if (audioFile) {
      blob = audioFile;
    } else if (audioURL) {
      try {
        const response = await fetch(audioURL);
        blob = await response.blob();
      } catch (error) {
        console.error("Error fetching blob from URL:", error);
        toast({ variant: "destructive", title: "Error", description: "Could not process recorded audio." });
        return;
      }
    }

    if (!blob) {
      toast({ variant: "destructive", title: "No audio", description: "Please record or upload audio first." });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    const reader = new FileReader();
    reader.readAsDataURL(blob);
    reader.onloadend = async () => {
      const base64data = reader.result as string;
      if (!base64data) {
        toast({ variant: "destructive", title: "Error", description: "Could not convert audio to data URI." });
        setIsLoading(false);
        return;
      }

      try {
        const result = await analyzeCry({ audioDataUri: base64data });
        setAnalysis(result);
      } catch (error) {
        console.error("Cry analysis error:", error);
        toast({ variant: "destructive", title: "Analysis Failed", description: "Could not analyze the cry. Please try again." });
      } finally {
        setIsLoading(false);
      }
    };
     reader.onerror = (error) => {
      console.error("FileReader error:", error);
      toast({ variant: "destructive", title: "File Reading Error", description: "Could not read the audio file." });
      setIsLoading(false);
    };
  };

  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6 p-4">
      {!audioURL ? (
        <>
          <Button onClick={isRecording ? handleStopRecording : handleStartRecording} size="lg" className="w-40 h-16 rounded-full gap-2 text-lg">
            {isRecording ? <><Square className="h-6 w-6" /> Stop</> : <><Mic className="h-6 w-6" /> Record</>}
          </Button>
          <div className="relative flex items-center text-sm text-muted-foreground">
            <span className="flex-shrink mx-4">or</span>
          </div>
          <Button asChild variant="outline" size="lg" className="w-40 h-16 rounded-full gap-2 text-lg">
            <label htmlFor="audio-upload" className="cursor-pointer flex items-center gap-2">
              <Upload className="h-6 w-6" /> Upload
              <input id="audio-upload" type="file" accept="audio/*" className="hidden" onChange={handleFileChange} />
            </label>
          </Button>
          {isRecording && (
              <div className="flex items-center gap-2 text-destructive mt-4">
                  <MicOff className="h-5 w-5 animate-pulse" />
                  <span className="font-medium">Recording...</span>
              </div>
          )}
        </>
      ) : (
        <div className="w-full flex flex-col items-center gap-4">
          <audio src={audioURL} controls className="w-full" />
           <div className="flex gap-4">
              <Button onClick={handleAnalyze} size="lg" disabled={isLoading} className="gap-2">
                <Wand2 className="h-5 w-5" />
                {isLoading ? 'Analyzing...' : 'Analyze Cry'}
              </Button>
              <Button onClick={resetState} size="lg" variant="outline" className="gap-2">
                <X className="h-5 w-5" />
                Clear
              </Button>
           </div>
        </div>
      )}

      {isLoading && (
          <div className="w-full">
              <AnalysisResult analysis={null} isLoading={true} />
          </div>
      )}

      {analysis && (
          <div className="w-full">
              <AnalysisResult analysis={analysis} isLoading={false} />
          </div>
      )}
    </div>
  );
}
