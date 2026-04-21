import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, Laptop, ShoppingBag, Send, Globe, Ship, TrendingUp, Cpu } from 'lucide-react';

const icons = [
  { Icon: Sparkles, top: '10%', left: '5%', speed: '15s', delay: '0s' },
  { Icon: Zap, top: '30%', left: '80%', speed: '12s', delay: '2s' },
  { Icon: Laptop, top: '60%', left: '10%', speed: '18s', delay: '5s' },
  { Icon: ShoppingBag, top: '80%', left: '70%', speed: '20s', delay: '1s' },
  { Icon: Send, top: '20%', left: '50%', speed: '14s', delay: '3s' },
  { Icon: Globe, top: '50%', left: '90%', speed: '16s', delay: '4s' },
  { Icon: Ship, top: '75%', left: '20%', speed: '22s', delay: '0s' },
  { Icon: TrendingUp, top: '40%', left: '30%', speed: '14s', delay: '6s' },
  { Icon: Cpu, top: '85%', left: '40%', speed: '19s', delay: '2s' },
];

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Pulsating Glow */}
      <div className="pulsate-bg absolute inset-0 md:inset-x-[-10%] md:inset-y-[-10%]" />
      
      {/* Floating Icons */}
      {icons.map((item, i) => (
        <div 
          key={i} 
          className="floating-icon" 
          style={{ 
            top: item.top, 
            left: item.left, 
            '--speed': item.speed,
            '--delay': item.delay 
          } as any}
        >
          <item.Icon className="w-8 h-8 opacity-20" strokeWidth={1} />
        </div>
      ))}

      {/* Mesh Gradient Mesh Overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] blend-overlay" />
    </div>
  );
}
