import { CustomCursor } from '@/components/CustomCursor';
import { ParticleBackground } from '@/components/ParticleBackground';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Links } from '@/components/Links';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      <ParticleBackground />
      
      {/* Content Layer (Foreground) */}
      <div className="relative z-10 selection:bg-[var(--color-neon-cyan)] selection:text-black">
        <Hero />
        <About />
        <Links />
        
        <footer className="w-full text-center z-10 text-[11px] text-white/30 tracking-[1px] uppercase pb-[30px] pt-12 relative font-sans">
          <p>&copy; 2024 Eng. Shehab Elebady • The Math Star System • Optimized for Logic</p>
        </footer>
      </div>
    </main>
  );
}
