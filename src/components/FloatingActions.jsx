import React, { useState } from 'react';
import { MessageCircle, Phone, Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function FloatingActions() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioContext, setAudioContext] = useState(null);

  // Gentle procedural audio ambience generator for immersive salon mood
  const toggleAmbientSound = () => {
    try {
      if (!isPlayingAudio) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = audioContext || new AudioCtx();
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        // Generate warm soft binaural pink noise / ambient tone
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 0.08; // very subtle volume
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        // Low-pass filter for cozy salon warmth
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.12, ctx.currentTime);

        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        noise.start();
        setAudioContext({ ctx, noise, gainNode });
        setIsPlayingAudio(true);
      } else {
        if (audioContext && audioContext.noise) {
          audioContext.noise.stop();
          setIsPlayingAudio(false);
        }
      }
    } catch (err) {
      console.warn('Audio Ambience not supported:', err);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      
      {/* Audio Mood Ambience Toggle */}
      <button
        onClick={toggleAmbientSound}
        className={`w-11 h-11 rounded-full border shadow-xl flex items-center justify-center transition-all cursor-pointer ${
          isPlayingAudio
            ? 'bg-[#D4AF37] text-black border-[#D4AF37] scale-105'
            : 'bg-black/75 backdrop-blur-md text-[#A3969B] hover:text-white border-white/20 hover:border-[#D4AF37]/50'
        }`}
        title={isPlayingAudio ? 'Mute Salon Ambience' : 'Play Salon Ambience Sound'}
        aria-label="Toggle salon audio ambience"
      >
        {isPlayingAudio ? <Volume2 size={18} className="animate-pulse" /> : <VolumeX size={18} />}
      </button>

      {/* Direct Call Button */}
      <a
        href="tel:+919440906313"
        className="w-12 h-12 rounded-full bg-black/85 hover:bg-black text-[#D4AF37] border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-2xl flex items-center justify-center transition-transform hover:scale-110"
        title="Call PS Unisex Salon (+91 94409 06313)"
        aria-label="Call PS Unisex Salon"
      >
        <Phone size={20} />
      </a>

      {/* Floating WhatsApp Action */}
      <a
        href="https://wa.me/919440906313?text=Hi%20PS%20Unisex%20Salon,%20I%20am%20exploring%20your%20services%20and%20would%20like%20to%20plan%20a%20visit."
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-black shadow-[0_0_25px_rgba(37,211,102,0.4)] hover:shadow-[0_0_35px_rgba(37,211,102,0.7)] transition-all hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={26} className="fill-black" />
        
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-30 animate-ping pointer-events-none" />

        {/* Hover Tooltip */}
        <div className="absolute right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-black/90 backdrop-blur-md text-white text-xs font-mono px-3.5 py-1.5 rounded-xl border border-[#25D366]/40 whitespace-nowrap pointer-events-none shadow-2xl">
          <span className="text-[#25D366] font-bold">WhatsApp</span> • Chat with PS Salon
        </div>
      </a>

    </div>
  );
}
