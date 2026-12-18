import React, { useState } from 'react';
import { Check, Code2, Copy } from 'lucide-react';

interface CodeSnippetBlockProps {
  code: string;
  label?: string;
}

export const CodeSnippetBlock: React.FC<CodeSnippetBlockProps> = ({
  code,
  label = 'Mã nguồn C tham khảo',
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard write errors in restricted frames
    }
  };

  return (
    <div className="rounded-lg overflow-hidden border border-[#2A352D] bg-[#18201B] text-[#E9EEEA]">
      <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-[#2A352D] bg-[#121814]">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8D3CB]">
          <Code2 className="w-3.5 h-3.5 text-[#6EE7B7] shrink-0" />
          <span>{label}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#324036] bg-[#1D2721] px-2.5 py-1 text-[11px] font-medium text-[#DCE5DE] hover:bg-[#26332B] hover:text-white transition-colors whitespace-nowrap shrink-0 no-print"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-[#6EE7B7]" />
              <span>Đã chép</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Sao chép code</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto font-mono text-xs sm:text-[13px] leading-relaxed text-[#E9EEEA] tracking-[0.01em] tab-size-4">
        <code>{code}</code>
      </pre>
    </div>
  );
};
