import { useEffect } from "react";
import { useParams, Link } from "wouter";
import { useAnalysis, type AnalysisResult } from "@/hooks/use-analysis";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ScoreChart } from "@/components/ScoreChart";
import { ArrowLeft, CheckCircle, AlertCircle, Lightbulb, Tag } from "lucide-react";
import { motion } from "framer-motion";

export default function Result() {
  const { id } = useParams<{ id: string }>();
  const { data, isLoading, error } = useAnalysis(Number(id));

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) {
    return <ResultSkeleton />;
  }

  if (error || !data) {
    return <ErrorState message={error?.message} />;
  }

  // Cast the JSON content to our typed interface
  const result = data.analysisJson as unknown as AnalysisResult;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-background pb-20">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center max-w-6xl mx-auto px-4">
          <Link href="/">
            <Button variant="ghost" className="gap-2 -ml-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="h-4 w-4" />
              Back to Analyzer
            </Button>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Analysis ID: #{id}</span>
          </div>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-8">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          
          {/* Left Column: Score & Key Stats */}
          <div className="space-y-6 lg:col-span-1">
            <motion.div variants={item}>
              <Card className="overflow-hidden border-none shadow-lg shadow-primary/5 ring-1 ring-border/50">
                <CardHeader className="bg-gradient-to-b from-blue-50/50 to-transparent pb-0">
                  <CardTitle className="text-center font-display text-xl">Resume Score</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ScoreChart score={result.score} />
                  <div className="mt-6 text-center">
                    <p className="text-sm text-muted-foreground">
                      Based on clarity, impact, and ATS best practices.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={item}>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Tag className="w-5 h-5 text-indigo-500" />
                    Detected Keywords
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {result.keywords.map((keyword, i) => (
                      <Badge key={i} variant="secondary" className="px-3 py-1 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-indigo-100">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Right Column: Detailed Feedback */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Summary */}
            <motion.div variants={item}>
              <div className="prose prose-blue max-w-none">
                <h2 className="font-display text-2xl font-bold mb-4">Executive Summary</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {result.summary}
                </p>
              </div>
            </motion.div>

            {/* Analysis Grid */}
            <div className="grid gap-6">
              
              {/* Strengths */}
              <motion.div variants={item}>
                <Card className="border-l-4 border-l-green-500 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-green-700">
                      <div className="p-2 bg-green-100 rounded-full">
                        <CheckCircle className="w-5 h-5" />
                      </div>
                      Strengths
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.strengths.map((point, i) => (
                        <li key={i} className="flex gap-3 text-foreground/80">
                          <span className="mt-2 w-1.5 h-1.5 bg-green-500 rounded-full flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Weaknesses */}
              <motion.div variants={item}>
                <Card className="border-l-4 border-l-orange-500 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-orange-700">
                      <div className="p-2 bg-orange-100 rounded-full">
                        <AlertCircle className="w-5 h-5" />
                      </div>
                      Areas for Improvement
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {result.weaknesses.map((point, i) => (
                        <li key={i} className="flex gap-3 text-foreground/80">
                          <span className="mt-2 w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Suggestions */}
              <motion.div variants={item}>
                <Card className="bg-blue-50/30 border-blue-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-blue-700">
                      <div className="p-2 bg-blue-100 rounded-full">
                        <Lightbulb className="w-5 h-5" />
                      </div>
                      Action Plan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-4">
                      {result.suggestions.map((point, i) => (
                        <li key={i} className="bg-white p-4 rounded-lg border border-blue-100 shadow-sm flex gap-4">
                          <span className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs font-bold">
                            {i + 1}
                          </span>
                          <span className="text-foreground/90">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>

            </div>

            <motion.div variants={item} className="flex justify-center pt-8">
              <Link href="/">
                <Button size="lg" className="px-8 shadow-lg shadow-primary/20 hover:shadow-primary/30">
                  Analyze Another Resume
                </Button>
              </Link>
            </motion.div>

          </div>
        </motion.div>
      </main>
    </div>
  );
}

function ResultSkeleton() {
  return (
    <div className="container max-w-6xl mx-auto px-4 py-8 space-y-8">
      <div className="h-16 w-full border-b mb-8 flex items-center">
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <Skeleton className="h-64 w-full rounded-xl" />
          <Skeleton className="h-40 w-full rounded-xl" />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-48 w-full rounded-xl" />
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

function ErrorState({ message }: { message?: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="text-center space-y-4 max-w-md px-4">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto text-red-600">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Analysis Not Found</h2>
        <p className="text-muted-foreground">
          {message || "We couldn't find the analysis you're looking for. It might have been deleted or doesn't exist."}
        </p>
        <Link href="/">
          <Button variant="outline" className="mt-4">Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
