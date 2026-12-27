

export function Experience() {
  return (
    <section className="max-w-[1200px] mx-auto px-6 mb-24 scroll-mt-32" id="experience">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="font-h2 text-3xl text-on-background">Professional Experience</h2>
        <div className="h-[1px] flex-grow bg-outline-variant/30"></div>
      </div>
      
      <div className="space-y-12 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-px before:bg-outline-variant/50">
        <div className="relative pl-12 group">
          <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-secondary bg-background z-10 group-hover:bg-secondary transition-colors"></div>
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 hover:border-secondary transition-all">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <h3 className="font-h2 text-xl text-primary">Associate Frontend Engineer</h3>
              <span className="font-code-sm text-xs bg-secondary/10 text-secondary px-3 py-1 rounded-full border border-secondary/20 uppercase font-bold">Jul 2026 - Present</span>
            </div>
            <a href="https://ekbana.com/" target="_blank" rel="noopener noreferrer" className="font-body-md font-bold text-on-surface mb-2 inline-block hover:text-secondary transition-colors">Ekbana Solutions Pvt. Ltd.</a>
            <ul className="text-on-surface-variant text-sm space-y-2 list-disc list-inside">
              <li className="leading-relaxed">Contributed to client projects like <span className="text-secondary">Parts Portal</span> and <span className="text-secondary">TTC-Food</span>.</li>
              <li className="leading-relaxed">Developed in-house platforms, including <span className="text-secondary">Taskzen, Devopxia, Codexia, and Testmink</span>.</li>
              <li className="leading-relaxed">Built UI features, integrated APIs, fixed bugs, and improved application performance.</li>
              <li className="leading-relaxed">Collaborated with frontend, backend, and QA teams to deliver quality features.</li>
            </ul>
          </div>
        </div>

        <div className="relative pl-12 group">
          <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-secondary bg-background z-10 group-hover:bg-secondary transition-colors"></div>
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 hover:border-secondary transition-all">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <h3 className="font-h2 text-xl text-primary">Junior Software Engineer</h3>
              <span className="font-code-sm text-xs bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20 uppercase font-bold">Jan 2026 - Jun 2026</span>
            </div>
            <p className="font-body-md font-bold text-on-surface mb-2">T.E.J. Center Private Limited</p>
            <ul className="text-on-surface-variant text-sm space-y-2 list-disc list-inside">
              <li className="leading-relaxed">Led the development of <span className="text-secondary">Okhati</span>, a healthcare management platform integrating OCR for prescription digitisation.</li>
              <li className="leading-relaxed">Collaborated within a large-scale monorepo architecture to ensure code modularity and shared component efficiency.</li>
              <li className="leading-relaxed">Implemented real-time features and robust backend services using Supabase and Node.js.</li>
            </ul>
          </div>
        </div>

        <div className="relative pl-12 group">
          <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-primary bg-background z-10 group-hover:bg-primary transition-colors"></div>
          <div className="bg-surface-container border border-outline-variant rounded-xl p-6 hover:border-primary transition-all">
            <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
              <h3 className="font-h2 text-xl text-primary">Software Engineering Fellow</h3>
              <span className="font-code-sm text-xs bg-secondary/10 text-secondary px-3 py-1 rounded-full border border-secondary/20 uppercase font-bold">Jul 2025 - Dec 2025</span>
            </div>
            <p className="font-body-md font-bold text-on-surface mb-2">T.E.J. Center Private Limited</p>
            <ul className="text-on-surface-variant text-sm space-y-2 list-disc list-inside">
              <li className="leading-relaxed">Engineered internal tools and contributed to full-stack feature development during an intensive fellowship.</li>
              <li className="leading-relaxed">Optimized database queries and improved frontend performance across multiple micro-apps.</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-16 flex justify-center">
        <a 
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-10 py-4 bg-surface-container border border-outline-variant text-on-surface font-bold rounded-xl hover:border-secondary hover:text-secondary transition-all shadow-xl group"
        >
          <span className="material-symbols-outlined transition-transform group-hover:scale-110">visibility</span>
          Preview Full Resume
        </a>
      </div>
    </section>
  );
}
