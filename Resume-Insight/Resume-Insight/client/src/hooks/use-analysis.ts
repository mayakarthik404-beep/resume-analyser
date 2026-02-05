import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

// Helper type to match the expected structure of analysisJson
export interface AnalysisResult {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywords: string[];
  summary: string;
}

export function useAnalysis(id: number) {
  return useQuery({
    queryKey: [api.analyze.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.analyze.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch analysis");
      
      const data = await res.json();
      // Validate schema on read
      return api.analyze.get.responses[200].parse(data);
    },
    enabled: !!id,
  });
}

export function useCreateAnalysis() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  return useMutation({
    mutationFn: async (resumeText: string) => {
      const validatedInput = api.analyze.create.input.parse({ resumeText });
      
      const res = await fetch(api.analyze.create.path, {
        method: api.analyze.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validatedInput),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Analysis failed");
      }

      return api.analyze.create.responses[200].parse(await res.json());
    },
    onSuccess: (data) => {
      toast({
        title: "Analysis Complete",
        description: "Your resume has been successfully analyzed.",
      });
      // Redirect to the result page
      setLocation(`/result/${data.id}`);
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
