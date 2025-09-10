// Header.jsx
import { Github, Linkedin, Instagram } from "lucide-react";
import { useTheme } from "../ThemeContext";

export default function Header() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-lg bg-header">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide text-white text-center md:text-left">
          MERN COURSE
        </h1>

        {/* Social Links and Theme Switcher */}
        <div className="flex items-center flex-wrap justify-center gap-4">
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/iamProgrammerVK"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-200 transition transform hover:scale-110"
            >
              <Github size={28} />
            </a>
            <a
              href="https://www.linkedin.com/in/iamvishnukumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-200 transition transform hover:scale-110"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="https://www.instagram.com/gamedev_vk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-200 transition transform hover:scale-110"
            >
              <Instagram size={28} />
            </a>
          </div>

          {/* Theme Switcher */}
          <div className="relative">
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-lg px-4 py-2 cursor-pointer appearance-none focus:outline-none focus:ring-2 focus:ring-white/50 pr-10"
            >
              {themes.map((t) => (
                <option key={t} value={t} className="text-gray-800">
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}