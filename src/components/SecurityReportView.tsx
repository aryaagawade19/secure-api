import { motion } from "framer-motion";
import { Download, Shield, CheckCircle2, XCircle, RotateCcw } from "lucide-react";
import type { SecurityReport } from "@/lib/analysis-engine";
import RiskMeter from "./RiskMeter";
import VulnerabilityCard from "./VulnerabilityCard";
import { Button } from "./ui/button";
import jsPDF from "jspdf";

interface SecurityReportViewProps {
  report: SecurityReport;
  juniorMode: boolean;
  onReset: () => void;
}

export default function SecurityReportView({ report, juniorMode, onReset }: SecurityReportViewProps) {
  const highCount = report.vulnerabilities.filter(v => v.severity === "high").length;
  const medCount = report.vulnerabilities.filter(v => v.severity === "medium").length;
  const lowCount = report.vulnerabilities.filter(v => v.severity === "low").length;

  const exportPdf = () => {
    const doc = new jsPDF();
    let y = 20;
    const lm = 15;
    const pw = 180;

    doc.setFontSize(18);
    doc.text("API Security Audit Report", lm, y);
    y += 12;

    doc.setFontSize(11);
    doc.text(`Security Score: ${report.overallScore}/100`, lm, y);
    y += 8;

    const summaryLines = doc.splitTextToSize(report.summary, pw);
    doc.text(summaryLines, lm, y);
    y += summaryLines.length * 6 + 8;

    doc.setFontSize(14);
    doc.text("Detected Vulnerabilities", lm, y);
    y += 8;

    for (const v of report.vulnerabilities) {
      if (y > 260) { doc.addPage(); y = 20; }
      doc.setFontSize(11);
      doc.text(`[${v.severity.toUpperCase()}] ${v.title}`, lm, y);
      y += 6;
      doc.setFontSize(9);
      const lines = doc.splitTextToSize(v.explanation, pw);
      doc.text(lines, lm + 4, y);
      y += lines.length * 5 + 4;
      const mitLines = doc.splitTextToSize(`Fix: ${v.mitigation}`, pw);
      doc.text(mitLines, lm + 4, y);
      y += mitLines.length * 5 + 6;
    }

    if (y > 240) { doc.addPage(); y = 20; }
    doc.setFontSize(14);
    doc.text("Best Practices Checklist", lm, y);
    y += 8;
    doc.setFontSize(10);
    for (const item of report.checklist) {
      doc.text(`${item.passed ? "✔" : "✘"} ${item.label}`, lm + 4, y);
      y += 6;
    }

    doc.save("security-audit-report.pdf");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Button variant="outline" size="sm" onClick={onReset} className="gap-2 font-mono text-xs">
          <RotateCcw className="w-3.5 h-3.5" /> New Analysis
        </Button>
        <Button variant="outline" size="sm" onClick={exportPdf} className="gap-2 font-mono text-xs">
          <Download className="w-3.5 h-3.5" /> Export PDF
        </Button>
      </div>

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border bg-card p-6"
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          <RiskMeter score={report.overallScore} />
          <div className="flex-1 space-y-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Security Summary
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{report.summary}</p>
            <div className="flex gap-3 flex-wrap">
              <span className="severity-high px-2.5 py-1 rounded text-xs font-bold font-mono">{highCount} High</span>
              <span className="severity-medium px-2.5 py-1 rounded text-xs font-bold font-mono">{medCount} Medium</span>
              <span className="severity-low px-2.5 py-1 rounded text-xs font-bold font-mono">{lowCount} Low</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Vulnerabilities */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Shield className="w-5 h-5 text-severity-high" />
          {juniorMode ? "Security Issues Found" : "Detected Vulnerabilities"}
        </h2>
        <div className="space-y-2">
          {report.vulnerabilities.map((v, i) => (
            <VulnerabilityCard key={v.id} vuln={v} index={i} juniorMode={juniorMode} />
          ))}
        </div>
      </div>

      {/* Checklist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl border bg-card p-6"
      >
        <h2 className="text-lg font-bold mb-4">
          {juniorMode ? "Security Checklist — Did You Cover These?" : "Best Practices Checklist"}
        </h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {report.checklist.map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              {item.passed ? (
                <CheckCircle2 className="w-4 h-4 text-severity-low flex-shrink-0" />
              ) : (
                <XCircle className="w-4 h-4 text-severity-high flex-shrink-0" />
              )}
              <span className={item.passed ? "text-muted-foreground" : "text-foreground font-medium"}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
