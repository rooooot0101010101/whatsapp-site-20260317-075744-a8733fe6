import React from 'react';
import './globals.css';

export const metadata = {
  title: 'Rahul Fitness Coach',
  description: 'Transform your fitness journey with personalized training programs.',
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <html lang="en" className="bg-gray-900 text-white">
      <body className="font-sans antialiased">
        <nav className="fixed w-full backdrop-blur-lg bg-black bg-opacity-50 p-4">
          <ul className="flex space-x-8">
            <li><a href="#home" className="hover:text-secondary">Home</a></li>
            <li><a href="#about" className="hover:text-secondary">About</a></li>
            <li><a href="#programs" className="hover:text-secondary">Programs</a></li>
            <li><a href="#transformations" className="hover:text-secondary">Transformations</a></li>
            <li><a href="#pricing" className="hover:text-secondary">Pricing</a></li>
            <li><a href="#contact" className="hover:text-secondary">Contact</a></li>
          </ul>
        </nav>
        <main className="pt-16">{children}</main>
        <footer className="bg-black py-8 text-center">
          <p>&copy; 2023 Rahul Fitness Coach. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;