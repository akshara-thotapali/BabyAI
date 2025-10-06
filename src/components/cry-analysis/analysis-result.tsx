import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { CryAnalysisOutput } from '@/ai/flows/cry-analysis-for-cause';
import { Bot } from 'lucide-react';

interface AnalysisResultProps {
  analysis: CryAnalysisOutput | null;
  isLoading: boolean;
}

export function AnalysisResult({ analysis, isLoading }: AnalysisResultProps) {
  if (isLoading) {
    return (
      <Card className="w-full">
        <CardHeader>
          <Skeleton className="h-7 w-48" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-6 w-full" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return null;
  }

  const confidencePercentage = Math.round(analysis.confidence * 100);

  return (
    <Card className="w-full bg-secondary">
       <CardHeader>
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary p-2 rounded-lg">
            <Bot className="h-6 w-6" />
          </div>
          <CardTitle className="font-headline text-2xl">Analysis Result</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">Likely Cause</h3>
          <p className="text-xl font-bold font-headline text-primary">{analysis.likelyCause}</p>
        </div>
        <div>
          <h3 className="text-sm font-medium text-muted-foreground">Confidence</h3>
          <div className="flex items-center gap-2 mt-1">
            <Progress value={confidencePercentage} className="w-full" />
            <span className="text-sm font-semibold">{confidencePercentage}%</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
