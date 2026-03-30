/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, Mail, Code, BookOpen, Terminal, Construction, MessageCircle } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 py-12">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-[#0a0a0a]">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/20 blur-[120px] rounded-full" />
      </div>

      <main className="max-w-4xl w-full text-center space-y-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-sm font-medium mb-4">
            <Construction size={16} />
            <span>Under Maintenance</span>
          </div>
          
          <p className="text-xl md:text-2xl text-zinc-400 font-light max-w-2xl mx-auto">
            Learn Python in a simple and practical way
          </p>

          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm max-w-xl mx-auto mt-8">
            <p className="text-zinc-300 leading-relaxed">
              🚧 Website is currently under maintenance. We’ll be back soon with better content!
            </p>
          </div>
        </motion.div>

        {/* What we offer */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
              <BookOpen size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Python Tutorials</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Comprehensive guides covering everything from basics to advanced topics.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
              <Terminal size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Beginner to Advanced</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Structured learning paths designed for every skill level.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
              <Code size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Practical Coding</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Real-world examples and projects to solidify your understanding.
            </p>
          </div>
        </motion.section>

        {/* Social / Contact */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-4 pt-8"
        >
          {/* WhatsApp Sticker/Button */}
          <a
            href="https://wa.me/+923345794487"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-all hover:scale-105 shadow-lg shadow-emerald-500/20"
          >
            <MessageCircle size={20} />
            WhatsApp
          </a>
          
          <a
            href="mailto:xnoctive@gmail.com"
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-colors"
          >
            <Mail size={20} />
            Email
          </a>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-24 text-zinc-500 text-sm">
        <p>© 2026 Ali Python Lab. All rights reserved.</p>
      </footer>
    </div>
  );
}
