import { FacebookIcon, GithubIcon, LinkedinIcon, WhatsappIcon } from '@/components/sections/Hero';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/10 mt-20">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} Yasir Ali. All rights reserved.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
            <GithubIcon className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-400 transition-colors">
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">
            <FacebookIcon className="w-5 h-5" />
          </a>
          <a href="https://wa.me/03444157654" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-green-500 transition-colors">
            <WhatsappIcon className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
