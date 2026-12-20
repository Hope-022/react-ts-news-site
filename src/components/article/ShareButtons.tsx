import { useState } from "react";
import { Link2, MessageCircle, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
}

type CopyStatus = "idle" | "copied" | "failed";

const buttonClass =
  "inline-flex items-center gap-1.5 rounded-full border border-bottle/30 px-3 py-1.5 text-sm font-medium hover:border-bottle";

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  async function shareNatively() {
    try {
      await navigator.share({ title, url });
    } catch {
      // the reader closed the share sheet; nothing to do
    }
  }

  return (
    <div role="group" aria-label="Share this story" className="flex flex-wrap items-center gap-2">
      <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={buttonClass}>
        <MessageCircle size={16} />
        Share on WhatsApp
      </a>
      <button type="button" onClick={copyLink} className={buttonClass}>
        <Link2 size={16} />
        Copy link
      </button>
      {canShare && (
        <button type="button" onClick={shareNatively} className={buttonClass}>
          <Share2 size={16} />
          Share
        </button>
      )}
      <span role="status" className="text-sm text-bottle/75">
        {status === "copied" && "Link copied"}
        {status === "failed" && "Couldn't copy the link"}
      </span>
    </div>
  );
}