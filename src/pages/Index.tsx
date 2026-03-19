import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Code, Zap, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import ThemeToggle from "@/components/ThemeToggle";
import AnalyzingAnimation from "@/components/AnalyzingAnimation";
import SecurityReportView from "@/components/SecurityReportView";
import { analyzeInput, EXAMPLE_INPUTS, type SecurityReport } from "@/lib/analysis-engine";

const LANGUAGES = ["Node.js", "Python", "Java", "Generic API"] as const;

export default function Index() {
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState<string>("Node.js");
  const [analyzing, setAnalyzing] = useState(false);
  const [report, setReport] = useState<SecurityReport | null>(null);
  const [juniorMode, setJuniorMode] = useState(false);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setAnalyzing(true);
    setReport(null);
    const result = await analyzeInput(input, language);
    setAnalyzing(false);
    setReport(result);
  };

  const loadExample = (key: keyof typeof EXAMPLE_INPUTS) => {
    setInput(EXAMPLE_INPUTS[key]);
    setReport(null);
  };

  const reset = () => {
    setReport(null);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container max-w-5xl mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-2.5">
            <Shield className="w-6 h-6 text-primary" />
            <h1 className="font-bold text-base font-mono tracking-tight">
              API Security Auditor
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground hidden sm:inline">Junior Mode</span>
              <Switch checked={juniorMode} onCheckedChange={setJuniorMode} />
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container max-w-5xl mx-auto px-4 py-8">
        {analyzing ? (
          <AnalyzingAnimation />
        ) : report ? (
          <SecurityReportView report={report} juniorMode={juniorMode} onReset={reset} />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Hero */}
            <div className="text-center space-y-3 py-6">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", damping: 12 }}
              >
                <Shield className="w-14 h-14 text-primary mx-auto mb-2" />
              </motion.div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Analyze Your API Security
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto text-sm">
                Paste an API endpoint, backend snippet, or OpenAPI definition. Get a professional security audit with OWASP mappings and actionable fixes.
              </p>
            </div>

            {/* Language Selector */}
            <div className="flex items-center justify-center gap-2">
              <Code className="w-4 h-4 text-muted-foreground" />
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setLanguage(lang)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                    language === lang
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="relative">
              <Textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`// Paste your API code, endpoint description, or request/response example here...\n\napp.post('/api/login', async (req, res) => {\n  const { email, password } = req.body;\n  // ...\n});`}
                className="min-h-[220px] font-mono text-sm bg-card resize-y"
              />
            </div>

            {/* Examples */}
            <div className="flex flex-wrap items-center gap-2 justify-center">
              <span className="text-xs text-muted-foreground">Try an example:</span>
              <Button variant="outline" size="sm" onClick={() => loadExample("loginApi")} className="text-xs font-mono gap-1.5">
                <Zap className="w-3 h-3" /> Login API
              </Button>
              <Button variant="outline" size="sm" onClick={() => loadExample("paymentApi")} className="text-xs font-mono gap-1.5">
                <Zap className="w-3 h-3" /> Payment API
              </Button>
              <Button variant="outline" size="sm" onClick={() => loadExample("jwtMiddleware")} className="text-xs font-mono gap-1.5">
                <Zap className="w-3 h-3" /> JWT Middleware
              </Button>
            </div>

            {/* Analyze Button */}
            <div className="flex justify-center">
              <Button
                onClick={handleAnalyze}
                disabled={!input.trim()}
                size="lg"
                className="gap-2 font-mono glow-primary px-8"
              >
                <Shield className="w-4 h-4" />
                Run Security Audit
              </Button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
