
"use client";

import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aiSymptomAssistant, type AiSymptomAssistantOutput } from "@/ai/flows/ai-symptom-assistant";
import { MessageSquare, Send, Sparkles, AlertCircle, RefreshCcw, User, Bot } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function AssistantPage() {
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiSymptomAssistantOutput | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    try {
      const response = await aiSymptomAssistant({ symptoms });
      setResult(response);
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSymptoms("");
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <header className="mb-8 text-center">
          <Badge className="mb-4 bg-accent/20 text-accent border-accent/20 px-4 py-1">AI Powered Tool</Badge>
          <h1 className="text-3xl font-headline font-bold text-primary">Symptom Assistant</h1>
          <p className="text-muted-foreground mt-2">Get immediate, helpful guidance before booking your appointment.</p>
        </header>

        <div className="grid gap-8">
          {!result ? (
            <Card className="border-none shadow-lg overflow-hidden">
              <CardHeader className="bg-primary text-primary-foreground">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  What are you experiencing?
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-sm text-muted-foreground mb-2">
                    Please describe your symptoms in detail (e.g., "I have a sharp pain in my lower back that started 2 days ago after lifting heavy boxes").
                  </p>
                  <Textarea 
                    placeholder="Describe how you're feeling..."
                    className="min-h-[200px] text-lg p-4 focus-visible:ring-primary border-muted"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    className="w-full h-14 rounded-full bg-primary hover:bg-primary/90 text-lg font-bold"
                    disabled={loading || !symptoms.trim()}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <RefreshCcw className="h-5 w-5 animate-spin" /> Analyzing Symptoms...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="h-5 w-5" /> Check Symptoms
                      </span>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <User className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] border">
                  <p className="text-muted-foreground italic">"{symptoms}"</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div className="space-y-6 max-w-[90%]">
                  <Card className="border-none shadow-lg overflow-hidden">
                    <CardHeader className="bg-secondary/50 border-b">
                      <CardTitle className="text-lg text-primary flex items-center gap-2">
                        <MessageSquare className="h-5 w-5" /> Preliminary Assessment
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="prose prose-blue max-w-none text-foreground leading-relaxed">
                        {result.preliminaryAssessment}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-lg overflow-hidden border-l-4 border-l-accent">
                    <CardHeader className="bg-accent/10">
                      <CardTitle className="text-lg text-accent-foreground flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-accent" /> Recommended Next Steps
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="text-foreground leading-relaxed whitespace-pre-line">
                        {result.generalRecommendations}
                      </div>
                      <div className="mt-8 flex flex-col sm:flex-row gap-4">
                        <Button asChild className="rounded-full bg-primary flex-1">
                          <a href="/doctors">Book Consultation</a>
                        </Button>
                        <Button onClick={reset} variant="outline" className="rounded-full border-muted flex-1">
                          Start Over
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          )}

          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3 text-sm text-yellow-800">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <p>
              <strong>Disclaimer:</strong> This AI tool provides preliminary information only and is NOT a medical diagnosis. If you are experiencing a medical emergency, please contact your local emergency services immediately.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
