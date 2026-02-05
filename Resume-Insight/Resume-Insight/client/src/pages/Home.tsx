import { ResumeForm } from "@/components/ResumeForm";
import { Badge } from "@/components/ui/badge";
import { Sparkles, CheckCircle2, FileText, BarChart3 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/50 via-white to-white dark:from-slate-950 dark:via-background dark:to-background">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-primary/5 to-transparent -z-10" />
      <div className="absolute top-0 right-0 w-1/3 h-96 bg-gradient-to-bl from-blue-100/20 to-transparent -z-10 blur-3xl" />

      <main className="container max-w-5xl mx-auto px-4 py-16 md:py-24">
        
        {/* Header Section */}
        <div className="text-center space-y-6 mb-16 relative">
          <Badge variant="secondary" className="px-4 py-1.5 rounded-full text-sm font-medium bg-white shadow-sm border-blue-100 text-blue-700 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-3.5 h-3.5 mr-2 text-blue-500" />
            AI-Powered Resume Optimization
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight text-foreground leading-[1.15]">
            Land your dream job <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              with a better resume
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Get instant, actionable feedback on your resume. Our AI analyzes your content against industry standards to help you stand out.
          </p>
        </div>

        {/* Form Section */}
        <div className="relative z-10 mb-24">
          <ResumeForm />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={<FileText className="w-6 h-6 text-blue-600" />}
            title="Deep Content Analysis"
            description="We go beyond spellcheck. Get feedback on impact, clarity, and tone."
          />
          <FeatureCard 
            icon={<BarChart3 className="w-6 h-6 text-indigo-600" />}
            title="ATS Scoring"
            description="See how well your resume parses and get a predictive match score."
          />
          <FeatureCard 
            icon={<CheckCircle2 className="w-6 h-6 text-teal-600" />}
            title="Actionable Fixes"
            description="Don't just see the problems. Get concrete suggestions on how to fix them."
          />
        </div>
      </main>

      <footer className="border-t border-border/40 py-8 mt-12 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AI Resume Analyzer. Built for job seekers.
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-6 rounded-2xl bg-white border border-border/60 hover:border-primary/20 shadow-sm hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
      <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-lg font-display font-bold mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
