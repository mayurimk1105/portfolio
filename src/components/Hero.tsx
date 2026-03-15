import { Linkedin, Github } from 'lucide-react';

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-50 p-4">
      <div className="flex flex-col items-center text-center max-w-2xl w-full">
        {/* Profile Photo */}
        <div className="mb-6">
          <img 
            src="https://github.com/mayurimk1105.png" 
            alt="Mayuri Kulkarni" 
            className="w-24 h-24 rounded-full border-2 border-neutral-200 shadow-sm"
          />
        </div>

        {/* Hero Content */}
        <h1 className="text-4xl font-bold text-neutral-900 tracking-tight mb-2">
          Mayuri Kulkarni
        </h1>
        <h2 className="text-xl font-medium text-neutral-600 mb-8">
          Assistant Manager at VOIS
        </h2>

        {/* Social Links */}
        <div className="flex gap-6 mt-2">
          <a 
            href="https://www.linkedin.com/in/mayurimk1105" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 transition-colors duration-200 flex items-center gap-2"
          >
            <Linkedin size={24} />
            <span className="sr-only">LinkedIn</span>
          </a>
          <a 
            href="https://github.com/mayurimk1105" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 transition-colors duration-200 flex items-center gap-2"
          >
            <Github size={24} />
            <span className="sr-only">GitHub</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
