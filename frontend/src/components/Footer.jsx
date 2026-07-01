import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-100 dark:bg-bg-footer text-text-body dark:text-slate-400 py-16 px-6 md:px-12 mt-auto border-t border-slate-200 dark:border-slate-800 relative overflow-hidden transition-colors duration-300">
      {/* Background Motion Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-[0.08] dark:opacity-[0.12] filter brightness-[0.75] dark:brightness-[0.8] contrast-[1.1] transition-all duration-300"
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-slate-100/40 dark:bg-slate-950/60 pointer-events-none" />
      </div>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 relative z-10">
        {/* Brand Block */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-brand-primary/20 p-2 rounded-xl border border-brand-primary/30">
              <ShieldCheck className="h-6 w-6 text-brand-primary dark:text-brand-accent" />
            </div>
            <span className="text-xl font-bold tracking-tight text-text-heading dark:text-white">
              VeriFact<span className="text-brand-primary dark:text-brand-accent">AI</span>
            </span>
          </div>
          <p className="text-text-muted dark:text-slate-400 max-w-sm text-[15px] leading-relaxed">
            Empowering global citizens with cutting-edge Machine Learning algorithms to identify false information, propaganda, and trust anomalies instantly.
          </p>
          {/* Socials */}
          <div className="flex items-center gap-4 mt-2">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-brand-primary text-text-muted dark:text-slate-400 hover:text-white dark:hover:text-white transition-all" aria-label="Twitter">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-brand-primary text-text-muted dark:text-slate-400 hover:text-white dark:hover:text-white transition-all" aria-label="GitHub">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/akash-kambar-344421332/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BTx7Y0jfQTwKrOiUPdfe0rA%3D%3D" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-brand-primary text-text-muted dark:text-slate-400 hover:text-white dark:hover:text-white transition-all" aria-label="LinkedIn">
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a href="mailto:akashkambar369@gmail.com" className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-brand-primary text-text-muted dark:text-slate-400 hover:text-white dark:hover:text-white transition-all">
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        {/* Column 1: Company */}
        <div className="flex flex-col gap-3.5 text-left">
          <h4 className="font-semibold text-text-heading dark:text-white tracking-wider uppercase text-xs">Company</h4>
          <ul className="flex flex-col gap-2.5 text-text-muted dark:text-slate-400 text-[14px]">
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Press Kit</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Trust & Safety</a></li>
          </ul>
        </div>

        {/* Column 2: Resources */}
        <div className="flex flex-col gap-3.5 text-left">
          <h4 className="font-semibold text-text-heading dark:text-white tracking-wider uppercase text-xs">Resources</h4>
          <ul className="flex flex-col gap-2.5 text-text-muted dark:text-slate-400 text-[14px]">
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Research Paper</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">API Reference</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">System Status</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Support Center</a></li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div className="flex flex-col gap-3.5 text-left">
          <h4 className="font-semibold text-text-heading dark:text-white tracking-wider uppercase text-xs">Quick Links</h4>
          <ul className="flex flex-col gap-2.5 text-text-muted dark:text-slate-400 text-[14px]">
            <li><Link to="/detect" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">AI Text Detector</Link></li>
            <li><Link to="/check-link" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">URL Verifier</Link></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-primary dark:hover:text-brand-accent transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1280px] mx-auto border-t border-slate-200 dark:border-slate-800/80 pt-8 text-center text-text-disabled dark:text-slate-500 text-[13px] flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
        <span>© {new Date().getFullYear()} VeriFact AI Inc. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-text-muted dark:hover:text-slate-350 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-text-muted dark:hover:text-slate-350 transition-colors">Terms</a>
          <a href="#" className="hover:text-text-muted dark:hover:text-slate-350 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
