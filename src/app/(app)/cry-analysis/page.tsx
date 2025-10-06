import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AudioRecorder } from '@/components/cry-analysis/audio-recorder';
import { Lightbulb } from 'lucide-react';

export default function CryAnalysisPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Baby Cry Analysis"
        description="Understand what your baby is trying to tell you."
      />

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Record or Upload Cry</CardTitle>
            </CardHeader>
            <CardContent>
              <AudioRecorder />
            </CardContent>
          </Card>
        </div>
        
        <Card className="bg-muted/50">
          <CardHeader>
            <div className="flex items-center gap-3">
                <div className="bg-primary/10 text-primary p-2 rounded-lg">
                    <Lightbulb className="h-6 w-6" />
                </div>
                <CardTitle className="font-headline text-2xl">How it works</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 text-muted-foreground">
            <p><strong>1. Record Audio:</strong> Use the microphone to record a short clip of your baby crying (5-10 seconds is ideal).</p>
            <p><strong>2. Upload (Optional):</strong> If you already have an audio file, you can upload it directly.</p>
            <p><strong>3. Analyze:</strong> Our AI will analyze the acoustic features of the cry to identify patterns.</p>
            <p><strong>4. Get Insight:</strong> Receive a suggestion for the likely cause, such as hunger, sleepiness, or discomfort.</p>
            <p className="text-xs mt-4"><strong>Disclaimer:</strong> This tool is for informational purposes and is not a substitute for parental intuition or professional medical advice.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
