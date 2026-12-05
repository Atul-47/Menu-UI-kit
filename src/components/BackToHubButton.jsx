import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function BackToHubButton() {
  return (
    <Link
      to="/"
      className="fixed top-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-obsidian/85 px-4 py-2 text-xs font-medium tracking-wider text-ivory backdrop-blur-md transition-all duration-300 hover:border-champagne hover:bg-obsidian hover:text-champagne shadow-lg"
    >
      <ArrowLeft className="h-3.5 w-3.5 text-champagne" />
      <span>All Menu Styles</span>
    </Link>
  );
}
