"use client";
import React, { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import './ThemeToggle.css';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <button className="theme-toggle-btn" aria-label="Toggle Theme"><span style={{opacity: 0}}>🌙</span></button>;
  }

  return (
    <button 
      className="theme-toggle-btn" 
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  );
}
