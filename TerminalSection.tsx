import React from 'react';
import { Github, Linkedin, Mail, Phone, ArrowUpRight } from 'lucide-react';
import GlareHover from './GlareHover';

interface SocialItem {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
  colorClass: string;
  glowColor: string;
  borderColor: string;
  description: string;
}

const socialItems: SocialItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    icon: Github,
    href: 'https://github.com/saumya-bari',
    label: 'saumya-bari',
    colorClass: 'text-neutral-200 group-hover:text-white',
    glowColor: '#ffffff',
    borderColor: 'border-white/10 hover:border-white/30',
    description: 'Explore repositories & visual experiments'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/saumya-bari-b97b51243?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    label: 'saumya-bari-b97b51243',
    colorClass: 'text-sky-400 group-hover:text-sky-300',
    glowColor: '#38bdf8',
    borderColor: 'border-sky-500/10 hover:border-sky-500/30',
    description: 'Professional networking & industry insights'
  },
  {
    id: 'email',
    name: 'Email',
    icon: Mail,
    href: 'mailto:saumyabari123@gmail.com',
    label: 'saumyabari123@gmail.com',
    colorClass: 'text-rose-400 group-hover:text-rose-300',
    glowColor: '#f43f5e',
    borderColor: 'border-rose-500/10 hover:border-rose-500/30',
    description: 'Send a message for collaborative ventures'
  },
  {
    id: 'phone',
    name: 'Phone',
    icon: Phone,
    href: 'tel:+918766598928',
    label: '+91 87665 98928',
    colorClass: 'text-amber-400 group-hover:text-amber-300',
    glowColor: '#f59e0b',
    borderColor: 'border-amber-500/10 hover:border-amber-500/30',
    description: 'Available for consultations & inquiries'
  }
];

export default function ContactSection() {
  return (
    <section id="contact-section" className="relative min-h-[90vh] bg-[#050505] text-white flex flex-col justify-between py-20 px-4 overflow-hidden border-t border-white/[0.04]">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none select-none" />
      
      {/* Background matrix mesh grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto w-full my-auto z-10 flex flex-col items-center">
        {/* Cinematic Monogram / Subtitle */}
        <div className="text-center mb-16 space-y-4">
          <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.4em] text-amber-500/80 font-bold select-none text-shadow-cinematic">
            Establish Connection
          </p>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-sans font-black tracking-tighter uppercase text-center bg-gradient-to-b from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
            GET IN TOUCH
          </h2>
          <div className="h-0.5 w-16 bg-gradient-to-r from-amber-500 to-amber-350 mx-auto mt-4" />
        </div>

        {/* Dynamic Bento Social Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full px-2">
          {socialItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <a
                key={item.id}
                href={item.href}
                target={item.id !== 'phone' ? '_blank' : undefined}
                rel="no-referrer"
                className="group block relative focus:outline-none"
              >
                <GlareHover
                  borderRadius="16px"
                  background="rgba(10, 10, 10, 0.75)"
                  glareColor={item.glowColor}
                  glareOpacity={0.25}
                  glareSize={150}
                  className={`border ${item.borderColor} rounded-2xl p-6 sm:p-8 h-full transition-all duration-300 backdrop-blur-md flex flex-col justify-between items-start gap-8 group-hover:scale-[1.02] group-hover:bg-neutral-950/80 shadow-[0_8px_30px_rgb(0,0,0,0.5)]`}
                >
                  <div className="w-full flex justify-between items-start">
                    {/* Icon frame */}
                    <div className="p-3 bg-white/[0.02] rounded-xl border border-white/[0.05] group-hover:border-white/[0.12] transition-colors duration-300">
                      <IconComponent className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors duration-300 ${item.colorClass}`} />
                    </div>
                    {/* Mini high-end portal Arrow */}
                    <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
                  </div>

                  {/* Descriptions */}
                  <div className="space-y-2 mt-4 select-none">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-500 group-hover:text-neutral-400">
                      {item.name}
                    </span>
                    <h3 className="text-lg sm:text-xl font-sans font-semibold text-white tracking-tight group-hover:text-amber-400 transition-colors duration-300">
                      {item.label}
                    </h3>
                    <p className="text-xs text-neutral-400 font-sans leading-relaxed group-hover:text-neutral-300 transition-colors duration-300">
                      {item.description}
                    </p>
                  </div>
                </GlareHover>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
