import { useState } from "react";
import { WHATSAPP_CHANNEL_URL } from "../../config/site";
import { Modal } from "./Modal";

interface SubscribeButtonProps {
  channelUrl?: string;
}

export function SubscribeButton({ channelUrl = WHATSAPP_CHANNEL_URL }: SubscribeButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="font-semibold"
      >
        Subscribe
      </button>
      {open && (
        <Modal title="Stay updated" onClose={() => setOpen(false)}>
          {channelUrl ? (
            <>
              <p className="mt-3 text-sm">Get Naija Wire updates on WhatsApp.</p>
              <a
                href={channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block rounded-full bg-bottle px-5 py-2 text-sm font-bold text-bone"
              >
                Join our WhatsApp channel
              </a>
            </>
          ) : (
            <p className="mt-3 text-sm">Newsletter and WhatsApp updates are coming soon.</p>
          )}
        </Modal>
      )}
    </>
  );
}