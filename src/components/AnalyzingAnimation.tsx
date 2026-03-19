import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const steps = [
  "Scanning for injection vulnerabilities...",
  "Checking authentication mechanisms...",
  "Analyzing authorization patterns...",
  "Evaluating data exposure risks...",
  "Mapping to OWASP Top 10...",
  "Generating security recommendations...",
];

export default function AnalyzingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-8">
      {/* Pulsing shield */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="relative"
      >
        <Shield className="w-16 h-16 text-primary" />
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-primary"
          animate={{ scale: [1, 2.5], opacity: [0.5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>

      <div className="space-y-2 text-center">
        <h3 className="text-lg font-bold font-mono text-primary">Analyzing Security</h3>
        <div className="space-y-1">
          {steps.map((step, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: [0, 1, 1, 0.4] }}
              transition={{ delay: i * 0.4, duration: 2 }}
              className="text-xs font-mono text-muted-foreground"
            >
              {step}
            </motion.p>
          ))}
        </div>
      </div>
    </div>
  );
}
