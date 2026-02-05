import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useCreateAnalysis } from "@/hooks/use-analysis";
import { Loader2, Wand2 } from "lucide-react";
import { motion } from "framer-motion";

export function ResumeForm() {
  const [text, setText] = useState("");
  const { mutate, isPending } = useCreateAnalysis();

  const handleSubmit = () => {
    if (text.length < 50) return;
    mutate(text);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-1 shadow-2xl shadow-primary/5 border-primary/10 overflow-hidden bg-background/50 backdrop-blur-sm">
        <div className="bg-card rounded-xl p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <h3 className="text-xl font-display font-semibold text-foreground">Paste your resume</h3>
            <p className="text-muted-foreground text-sm">
              Copy and paste your resume text below. We'll analyze it for strengths, weaknesses, and ATS compatibility.
            </p>
          </div>

          <div className="relative">
            <Textarea
              placeholder="Paste your resume content here (e.g., Summary, Experience, Education)..."
              className="min-h-[300px] resize-y p-6 text-base leading-relaxed bg-secondary/30 focus:bg-background transition-all border-border/50 focus:border-primary/50 font-mono text-sm shadow-inner"
              value={text}
              onChange={(e) => setText(e.target.value)}
              disabled={isPending}
            />
            <div className="absolute bottom-4 right-4 text-xs text-muted-foreground bg-background/80 px-2 py-1 rounded backdrop-blur-sm border border-border/50">
              {text.length} characters
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-2">
            <p className="text-xs text-muted-foreground text-center sm:text-left">
              <span className="font-semibold text-primary">Pro Tip:</span> Include your skills section for better keyword matching.
            </p>
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={text.length < 50 || isPending}
              className="w-full sm:w-auto font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all px-8"
            >
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Analyze Resume
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
