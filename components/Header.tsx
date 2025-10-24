
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="container mx-auto py-4 px-4 md:px-8 flex justify-between items-center">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
          FashionTone Studio
        </h1>
        <p className="text-sm text-gray-500 hidden md:block">AI-Powered Fashion Editor</p>
      </div>
    </header>
  );
};
