"use client";

import { useState } from 'react';
import { Bot, Sparkles, Wand2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { personalizedRoutineSuggestions, PersonalizedRoutineSuggestionsInput } from '@/ai/flows/personalized-routine-suggestions';
import { analyzeSymptoms, SymptomAnalysisInput } from '@/ai/flows/ai-symptom-analysis';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '../ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import type { Baby } from '@/lib/types';
import { collection, query } from 'firebase/firestore';
import React from 'react';

type AssistantMode = 'routine' | 'symptoms';

export function AiAssistant() {
  const [mode, setMode] = useState<AssistantMode>('routine');
  const [symptoms, setSymptoms] = useState('');
  const [selectedBabyId, setSelectedBabyId] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();
  const { user } = useUser();
  const firestore = useFirestore();

  const babiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, 'users', user.uid, 'babyProfiles'));
  }, [user, firestore]);

  const { data: babies, isLoading: isLoadingBabies } = useCollection<Baby>(babiesQuery);

  const selectedBaby = babies?.find(b => b.id === selectedBabyId);

  React.useEffect(() => {
    if (babies && babies.length > 0 && !selectedBabyId) {
      setSelectedBabyId(babies[0].id);
    }
  }, [babies, selectedBabyId]);

  const getAgeInMonths = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let months = (today.getFullYear() - birthDate.getFullYear()) * 12;
    months -= birthDate.getMonth();
    months += today.getMonth();
    return months <= 0 ? 0 : months;
  };

  const handleGetSuggestion = async () => {
    if (!selectedBaby) {
      toast({
        variant: "destructive",
        title: "No baby selected",
        description: "Please select a baby to get advice.",
      });
      return;
    }
    
    setIsLoading(true);
    setResult(null);
    try {
      if (mode === 'routine') {
        const input: PersonalizedRoutineSuggestionsInput = {
          babyName: selectedBaby.name,
          babyAgeMonths: getAgeInMonths(selectedBaby.dateOfBirth),
          feedingLogs: JSON.stringify(selectedBaby.feedingLogs || []),
          sleepLogs: JSON.stringify(selectedBaby.sleepLogs || []),
          diaperChangeLogs: JSON.stringify(selectedBaby.diaperLogs || []),
          developmentalStage: 'Normal for age', // Example value
        };
        const response = await personalizedRoutineSuggestions(input);
        setResult(response.routineSuggestions);
      } else {
        if (!symptoms.trim()) {
          toast({
            variant: "destructive",
            title: "Symptoms required",
            description: "Please describe your baby's symptoms.",
          });
          setIsLoading(false);
          return;
        }
        const input: SymptomAnalysisInput = {
          babyName: selectedBaby.name,
          symptoms: symptoms,
          feedingLogs: JSON.stringify(selectedBaby.feedingLogs || []),
          sleepLogs: JSON.stringify(selectedBaby.sleepLogs || []),
        };
        const response = await analyzeSymptoms(input);
        setResult(`**Potential Causes:**\n${response.potentialCauses}\n\n**Recommended Actions:**\n${response.recommendedActions}\n\n**Disclaimer:**\n${response.disclaimer}`);
      }
    } catch (error) {
      console.error("AI Assistant Error:", error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not get suggestions from the AI assistant. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-lg">
            <Bot className="h-6 w-6" />
          </div>
          <CardTitle className="font-headline text-2xl">AI Assistant</CardTitle>
        </div>
        <CardDescription>Get personalized advice for your baby.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="flex items-center gap-2">
            <Button variant={mode === 'routine' ? 'default' : 'outline'} onClick={() => setMode('routine')} className="gap-2">
                <Wand2 /> Routine Suggestions
            </Button>
            <Button variant={mode === 'symptoms' ? 'default' : 'outline'} onClick={() => setMode('symptoms')} className="gap-2">
                <Sparkles /> Symptom Analysis
            </Button>
        </div>
        <div className="grid gap-2">
            <label htmlFor="baby-select" className="text-sm font-medium">For baby</label>
            {isLoadingBabies ? <Skeleton className="h-10 w-[180px]" /> :
              <Select value={selectedBabyId} onValueChange={setSelectedBabyId}>
                <SelectTrigger id="baby-select" className="w-[180px]">
                  <SelectValue placeholder="Select a baby" />
                </SelectTrigger>
                <SelectContent>
                  {babies?.map(baby => (
                    <SelectItem key={baby.id} value={baby.id}>{baby.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            }
        </div>

        {mode === 'symptoms' && (
          <div className="grid gap-2">
            <label htmlFor="symptoms-input" className="text-sm font-medium">Describe Symptoms</label>
            <Textarea 
              id="symptoms-input"
              placeholder={`e.g., "High fever, persistent cough, and loss of appetite."`}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              rows={3}
            />
          </div>
        )}
        
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}

        {result && (
          <Card className="bg-muted/50">
            <CardContent className="p-4">
                <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                    {result.split('\n\n').map((paragraph, pIndex) => (
                        <p key={pIndex}>
                            {paragraph.split('\n').map((line, lIndex) => {
                                const isBold = line.startsWith('**') && line.endsWith('**');
                                const content = isBold ? line.substring(2, line.length - 2) : line;
                                return (
                                    <React.Fragment key={lIndex}>
                                        {isBold ? <strong>{content}</strong> : content}
                                        <br />
                                    </React.Fragment>
                                );
                            })}
                        </p>
                    ))}
                </div>
            </CardContent>
          </Card>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGetSuggestion} disabled={isLoading || isLoadingBabies}>
          {isLoading ? 'Thinking...' : 'Get Advice'}
        </Button>
      </CardFooter>
    </Card>
  );
}
