"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { complianceAnalysis } from "@/ai/flows/compliance-analysis-tool";
import { getComplianceAnalysis } from "@/app/actions";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles, Lightbulb, TrendingUp } from "lucide-react";

const formSchema = z.object({
  inspectionData: z.string().min(10, {
    message: "Please provide more detailed inspection data.",
  }),
});

type FormData = z.infer<typeof formSchema>;
type AnalysisOutput = Awaited<ReturnType<typeof complianceAnalysis>>;

const sampleData = JSON.stringify(
  [
    { "asset": "HYD-001", "result": "pressure_low", "date": "2025-10-19", "notes": "Reading was 5.2 bar" },
    { "asset": "PMP-001", "result": "battery_low", "date": "2025-10-19", "notes": "Backup battery at 45%" },
    { "asset": "HYD-002", "result": "ok", "date": "2025-10-18" },
    { "asset": "SPK-L2-05", "result": "ok", "date": "2025-10-18" }
  ], null, 2
);

export function ComplianceAnalysisTool() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisOutput | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inspectionData: "",
    },
  });

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setIsLoading(true);
    setAnalysisResult(null);
    const result = await getComplianceAnalysis(data);
    setIsLoading(false);

    if (result.success) {
      setAnalysisResult(result.data!);
    } else {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: result.error,
      });
    }
  };

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="text-primary h-6 w-6" />
          <CardTitle className="font-headline">Compliance Analysis Tool</CardTitle>
        </div>
        <CardDescription>
          Paste raw inspection data (e.g., JSON, CSV text) to get AI-powered insights and recommendations.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="inspectionData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Inspection Data</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Paste your inspection data here..."
                      className="min-h-[150px] font-mono text-xs"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex items-center gap-2">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  "Generate Analysis"
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => form.setValue("inspectionData", sampleData)}
                disabled={isLoading}
              >
                Use Sample Data
              </Button>
            </div>
          </form>
        </Form>
        {analysisResult && (
          <div className="mt-6 space-y-4 animate-in fade-in-50">
            <h3 className="text-lg font-semibold font-headline">Analysis Results</h3>
            <div className="grid gap-4 sm:grid-cols-1">
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Lightbulb className="h-5 w-5 text-accent" /> Key Insights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{analysisResult.insights}</p>
                </CardContent>
              </Card>
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Sparkles className="h-5 w-5 text-accent" /> Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{analysisResult.recommendations}</p>
                </CardContent>
              </Card>
              <Card className="bg-background">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <TrendingUp className="h-5 w-5 text-accent" /> Compliance Score Impact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{analysisResult.complianceScoreImpact}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
