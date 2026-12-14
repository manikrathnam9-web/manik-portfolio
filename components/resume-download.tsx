import { Download } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function ResumeDownload({ className = "btn-secondary" }: { className?: string }) {
  return (
    <a
      className={className}
      download={portfolio.resumeFileName}
      href={portfolio.resumeUrl}
    >
      <Download size={16} strokeWidth={2} />
      <span>Download Resume</span>
    </a>
  );
}
