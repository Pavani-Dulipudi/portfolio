import stackImage from '../assets/about/pavani-avatar.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const PythonIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M61.94 12.28c-17.13 0-31.1 11.23-31.1 27.18v11.39h31.7v4.54H30.84C13.84 55.39 0 68.04 0 85c0 16.96 14.13 30.77 31.1 30.77h11.24v-15.6c0-14.77 12.28-27.18 27.18-27.18h31.1v-11.39H68.94v-4.54h31.7C117.7 57.06 128 44.75 128 27.78c0-16.96-14.13-30.77-31.1-30.77zm-13.43 9.1c2.49 0 4.5 2 4.5 4.5s-2.01 4.5-4.5 4.5-4.5-2.01-4.5-4.5 2.01-4.5 4.5-4.5z"/>
      <path fill="#FFE873" d="M66.06 115.72c17.13 0 31.1-11.23 31.1-27.18V77.15H65.46v-4.54h31.7c17 0 30.84-12.65 30.84-29.62 0-16.96-14.13-30.77-31.1-30.77H85.66v15.6c0 14.77-12.28 27.18-27.18 27.18H27.38v11.39h31.7v4.54H27.38C10.3 70.94 0 83.25 0 100.22c0 16.96 14.13 30.78 31.1 30.78h25z"/>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Python</span>
  </div>
);

const SqlIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <path fill="#00758F" d="M64 8C33.07 8 8 16.06 8 26s25.07 18 56 18 56-8.06 56-18-25.07-18-56-18zm0 24c-26.47 0-48-6.27-48-14s21.53-14 48-14 48 6.27 48 14-21.53 14-48 14z" />
      <path fill="#00758F" d="M120 48c0-2.31-1.39-4.52-4-6.55-5.59 4.39-16.31 7.55-29.28 8.91C80.24 51.04 72.33 51.4 64 51.4s-16.24-.36-22.72-1.04C28.31 48.99 17.59 45.83 12 41.45 9.39 43.48 8 45.69 8 48c0 9.94 25.07 18 56 18s56-8.06 56-18z" />
      <path fill="#00758F" d="M120 78c0-2.31-1.39-4.52-4-6.55-5.59 4.39-16.31 7.55-29.28 8.91C80.24 81.04 72.33 81.4 64 81.4s-16.24-.36-22.72-1.04C28.31 78.99 17.59 75.83 12 71.45 9.39 73.48 8 75.69 8 78c0 9.94 25.07 18 56 18s56-8.06 56-18z" />
      <path fill="#00758F" d="M120 108c0-2.31-1.39-4.52-4-6.55-5.59 4.39-16.31 7.55-29.28 8.91C80.24 111.04 72.33 111.4 64 111.4s-16.24-.36-22.72-1.04C28.31 108.99 17.59 105.83 12 101.45c-2.61 2.03-4 4.24-4 6.55 0 9.94 25.07 18 56 18s56-8.06 56-18z" />
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">SQL / DB</span>
  </div>
);

const ReactIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <g stroke="#00d8ff" strokeWidth="4.5" fill="none" transform="translate(10, 10)">
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(30 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(90 54 54)" />
        <ellipse cx="54" cy="54" rx="16" ry="46" transform="rotate(150 54 54)" />
        <circle cx="54" cy="54" r="7" fill="#00d8ff" />
      </g>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">React.js</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Pavani Dulipudi — Python Full Stack Developer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <PythonIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <SqlIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <ReactIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
