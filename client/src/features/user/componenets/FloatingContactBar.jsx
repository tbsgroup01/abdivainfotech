import React, { useState } from "react";
import {
  Phone,
  MessageCircle,
  X,
  Send,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Headphones,
} from "lucide-react";

export default function FloatingContactBar() {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");
  const [chatSubmitted, setChatSubmitted] = useState(false);

  const defaultWhatsappMessage =
    "Hi Abdiva Infotech, I want to inquire about Data Entry Projects and BPO Services.";
  const whatsappUrl = `https://wa.me/918439370893?text=${encodeURIComponent(defaultWhatsappMessage)}`;

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatMessage.trim()) return;
    setChatSubmitted(true);
    setTimeout(() => {
      window.open(
        `https://wa.me/918439370893?text=${encodeURIComponent(chatMessage)}`,
        "_blank",
        "noopener,noreferrer"
      );
      setChatSubmitted(false);
      setChatMessage("");
      setChatOpen(false);
    }, 1000);
  };

  return (
    <>
      {/* 1. Floating Bottom-Left: WhatsApp Green Pill (Circular 'Gol' on Mobile) */}
      <div className="fixed bottom-3 sm:bottom-5 left-3 sm:left-5 z-40 animate-in fade-in slide-in-from-bottom-3 duration-300">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 sm:w-auto sm:h-auto inline-flex items-center justify-center gap-2 sm:px-4.5 sm:py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer border border-emerald-300/40"
          title="Chat on WhatsApp"
        >
          {/* WhatsApp Official SVG Logo */}
          <svg
            viewBox="0 0 24 24"
            className="w-6 h-6 sm:w-4.5 sm:h-4.5 fill-current shrink-0"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
          <span className="tracking-wide hidden sm:inline">WhatsApp</span>
        </a>
      </div>

      {/* 2. Floating Bottom-Right: Chat Us / Call Pill (Circular 'Gol' on Mobile) */}
      <div className="fixed bottom-3 sm:bottom-5 right-3 sm:right-5 z-40 animate-in fade-in slide-in-from-bottom-3 duration-300">
        <button
          type="button"
          onClick={() => setChatOpen(!chatOpen)}
          className="w-12 h-12 sm:w-auto sm:h-auto inline-flex items-center justify-center gap-2 sm:px-4.5 sm:py-2.5 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border border-amber-300/80"
          title="Chat with Us or Call"
        >
          <Phone className="w-5 h-5 sm:w-4 sm:h-4 stroke-[2.5]" />
          <span className="tracking-wide hidden sm:inline">Chat Us</span>
          <span className="relative hidden sm:flex h-2 w-2 ml-0.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-600 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
          </span>
        </button>
      </div>

      {/* 3. Interactive Chat Popover Drawer / Modal */}
      {chatOpen && (
        <>
          {/* Backdrop on mobile */}
          <div
            className="fixed inset-0 bg-black/20 z-45 sm:hidden"
            onClick={() => setChatOpen(false)}
          />

          <div className="fixed bottom-18 sm:bottom-22 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 z-50 overflow-hidden animate-in slide-in-from-bottom-4 duration-200 text-left">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#0e6b38] to-emerald-700 p-4 sm:p-5 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center border border-white/20">
                  <Headphones className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white leading-tight">
                    Abdiva Support &amp; Helpdesk
                  </h4>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-100 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                    <span>Online · Quick Assistance</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-5 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Direct Call Quick Action */}
              <a
                href="tel:+918439370893"
                className="flex items-center justify-between p-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors group cursor-pointer text-slate-900"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow-xs">
                    <Phone className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      Direct Voice Helpline
                    </div>
                    <div className="text-[11px] text-slate-600 font-mono">
                      +91 8439370893
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-full">
                  Call Now
                </span>
              </a>

              {/* Direct WhatsApp Quick Action */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors group cursor-pointer text-slate-900"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-xs">
                    <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      WhatsApp Live Chat
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Instant response &amp; file sharing
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-800 bg-emerald-200/60 px-2 py-0.5 rounded-full">
                  Chat Now
                </span>
              </a>

              {/* Instant Message Composer */}
              <div className="pt-2 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-700 mb-2">
                  Send a Quick Inquiry:
                </div>
                {chatSubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 text-[#0e6b38] mx-auto" />
                    <div className="text-xs font-bold text-slate-900">
                      Redirecting to WhatsApp...
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSendChat} className="space-y-2.5">
                    <textarea
                      rows={3}
                      required
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      placeholder="Hi, I want to know more about Data Entry projects, pricing, and onboarding..."
                      className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e6b38] text-xs text-slate-800 resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0e6b38] hover:bg-[#0b542c] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
                    >
                      <span>Send to Support</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
