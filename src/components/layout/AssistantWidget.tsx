
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Bot, X, Send, RefreshCcw, Sparkles, AlertCircle, MessageSquare } from "lucide-react";
import { aiSymptomAssistant, type AiSymptomAssistantOutput } from "@/ai/flows/ai-symptom-assistant";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function AssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AiSymptomAssistantOutput | null>(null);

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
    <div className="fixed bottom-6 right-6 z-50">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button 
            size="icon" 
            className="h-14 w-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 text-white animate-bounce-subtle"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Bot className="h-7 w-7" />}
          </Button>
        </PopoverTrigger>
        <PopoverContent side="top" align="end" className="p-0 w-[350px] sm:w-[400px] border-none shadow-2xl rounded-2xl overflow-hidden mb-4">
          <Card className="border-none shadow-none">
            <CardHeader className="bg-primary text-primary-foreground p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Bot className="h-5 w-5" />
                  Symptom Assistant
                </CardTitle>
                <Sparkles className="h-4 w-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent className="p-4 bg-background">
              {!result ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-xs text-muted-foreground">
                    Describe how you're feeling for a preliminary assessment.
                  </p>
                  <Textarea 
                    placeholder="e.g., I have a headache and feel dizzy..."
                    className="min-h-[120px] text-sm focus-visible:ring-primary"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                  />
                  <Button 
                    type="submit" 
                    className="w-full rounded-full bg-primary"
                    disabled={loading || !symptoms.trim()}
                  >
                    {loading ? (
                      <RefreshCcw className="h-4 w-4 animate-spin mr-2" />
                    ) : (
                      <Send className="h-4 w-4 mr-2" />
                    )}
                    {loading ? "Analyzing..." : "Check Symptoms"}
                  </Button>
                </form>
              ) : (
                <ScrollArea className="h-[400px] pr-4">
                  <div className="space-y-4 pb-4">
                    <div className="bg-muted p-3 rounded-lg text-sm italic">
                      "{symptoms}"
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-primary font-bold text-sm">
                        <MessageSquare className="h-4 w-4" /> Assessment
                      </div>
                      <p className="text-sm leading-relaxed text-foreground">
                        {result.preliminaryAssessment}
                      </p>
                    </div>

                    <div className="space-y-2 border-t pt-3">
                      <div className="flex items-center gap-2 text-accent font-bold text-sm">
                        <AlertCircle className="h-4 w-4" /> Next Steps
                      </div>
                      <p className="text-sm leading-relaxed text-foreground whitespace-pre-line">
                        {result.generalRecommendations}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2 pt-4">
                      <Button asChild className="rounded-full w-full bg-primary text-xs">
                        <a href="/doctors">Book Consultation</a>
                      </Button>
                      <Button onClick={reset} variant="ghost" className="rounded-full w-full text-xs">
                        Start Over
                      </Button>
                    </div>
                  </div>
                </ScrollArea>
              )}
              
              <div className="mt-4 p-2 bg-yellow-50 border border-yellow-100 rounded text-[10px] text-yellow-800 flex gap-2">
                <AlertCircle className="h-3 w-3 shrink-0" />
                <p>Not a medical diagnosis. In case of emergency, call local emergency services.</p>
              </div>
            </CardContent>
          </Card>
        </PopoverContent>
      </Popover>
    </div>
  );
}
