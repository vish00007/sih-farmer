import { useState } from "react";
import { motion } from "motion/react";
import {
  Sprout,
  Bug,
  CloudSun,
  Droplets,
  Mic,
  Mail,
  Phone,
  Menu,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Landingpage() {
  return (
    <>
      <Design />
    </>
  );
}

function Design() {
  return (
    <>
      <div className="flex flex-col min-h-screen bg-gradient-to-b from-green-50 via-white to-green-100">
        <Navbar />
        <MainContent />
        <Card />
        <Footer />
      </div>
    </>
  );
}

function Navbar() {
  const [language, setLanguage] = useState("Language");
  const [isOpen, setIsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
       
        <div className="flex items-center space-x-3">
          <img
            src="KrishMitra_Logo_Option3.jpg"
            alt="Logo"
            className="w-14 h-14 rounded-lg shadow-md"
          />
          <span className="text-2xl font-extrabold text-green-700 tracking-wide">
            KrishMitra
          </span>
        </div>

       
        <ul className="hidden md:flex items-center space-x-8 font-medium text-gray-700">
          <li>
            <button className="hover:text-green-600 transition">Home</button>
          </li>
          <li>
            <button className="hover:text-green-600 transition">About</button>
          </li>
          <li>
            <button className="hover:text-green-600 transition">Contact</button>
          </li>

       
          <li className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="px-4 py-2 border rounded-md bg-green-50 hover:bg-green-100 transition"
            >
              {language} ⬇
            </button>
            {isOpen && (
              <ul className="absolute right-0 mt-2 w-36 bg-white border rounded-lg shadow-lg overflow-hidden">
                {["English", "Hindi", "Odia", "Haryanvi", "Punjabi"].map(
                  (lang, index) => (
                    <li
                      key={index}
                      className="px-4 py-2 hover:bg-green-50 cursor-pointer"
                      onClick={() => {
                        setLanguage(lang);
                        setIsOpen(false);
                      }}
                    >
                      {lang}
                    </li>
                  )
                )}
              </ul>
            )}
          </li>

        
          <li>
            <Link to="/signup">
              <button className="px-5 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition">
                Sign Up
              </button>
            </Link>
          </li>
          <li>
            <Link to="/Login">
            <button className="px-5 py-2 bg-yellow-500 text-white rounded-lg shadow-md hover:bg-yellow-600 transition">
              Login
            </button>
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
          >
            {menuOpen ? "✖" : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md">
          <ul className="flex flex-col items-start px-6 py-4 space-y-3 font-medium text-gray-700">
            <li>
              <button className="hover:text-green-600 transition">Home</button>
            </li>
            <li>
              <button className="hover:text-green-600 transition">About</button>
            </li>
            <li>
              <button className="hover:text-green-600 transition">Contact</button>
            </li>
            <li>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="px-4 py-2 border rounded-md bg-green-50 hover:bg-green-100 transition"
              >
                {language} ⬇
              </button>
              {isOpen && (
                <ul className="mt-2 w-36 bg-white border rounded-lg shadow-lg overflow-hidden">
                  {["English", "Hindi", "Odia", "Haryanvi", "Punjabi"].map(
                    (lang, index) => (
                      <li
                        key={index}
                        className="px-4 py-2 hover:bg-green-50 cursor-pointer"
                        onClick={() => {
                          setLanguage(lang);
                          setIsOpen(false);
                        }}
                      >
                        {lang}
                      </li>
                    )
                  )}
                </ul>
              )}
            </li>
            <li>
              <button className="w-full px-5 py-2 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition">
                Sign Up
              </button>
            </li>
            <li>
              <button className="w-full px-5 py-2 bg-yellow-500 text-white rounded-lg shadow-md hover:bg-yellow-600 transition">
                Login
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

function MainContent() {
  return (
    <>
      <div className="mt-16 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold text-green-700 drop-shadow-lg tracking-wide">
          KRISHMITRA
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-gray-700 font-medium max-w-2xl mx-auto leading-relaxed">
          🌱 Empowering Farmers with{" "}
          <span className="text-green-600 font-semibold"> AI </span>
          for a Future Harvest
        </p>
      </div>

      <motion.img
        src="KrishMitra - Clean Design.jpeg"
        alt="KrishMitra"
        className="mt-12 mx-auto w-3/4 md:w-1/2 rounded-2xl shadow-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        whileHover={{ scale: 1.05, rotate: 1 }}
        whileTap={{ scale: 0.95 }}
      />
    </>
  );
}

function Card() {
  return (
    <>
      <div className="mx-6 md:mx-12 my-16 p-10 rounded-2xl bg-gradient-to-br from-green-50 via-white to-green-100 shadow-xl border border-gray-200">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-gray-900 tracking-wide">
            Smart Farming Functions
          </h2>
          <p className="text-gray-600 mt-4 text-lg leading-relaxed max-w-3xl mx-auto">
            Empowering farmers with AI-driven insights, weather intelligence,
            and inclusive voice-based support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
    
          <div className="group rounded-2xl bg-gradient-to-b from-green-50 to-green-100 p-6 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <Sprout className="w-10 h-10 text-green-700 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-green-800 mb-2">
              Yield Prediction
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Forecast harvest using soil, weather & satellite data. Plan ahead
              with confidence.
            </p>
          </div>

         
          <div className="group rounded-2xl bg-gradient-to-b from-yellow-50 to-yellow-100 p-6 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <Bug className="w-10 h-10 text-yellow-700 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-yellow-800 mb-2">
              Disease Detection
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Upload leaf photos to detect crop diseases & pests. Get instant
              remedies with action plans.
            </p>
          </div>

          <div className="group rounded-2xl bg-gradient-to-b from-blue-50 to-blue-100 p-6 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <CloudSun className="w-10 h-10 text-blue-700 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              Weather Alerts
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Receive localized alerts for rain, drought, heat or frost. Stay
              prepared with real-time warnings.
            </p>
          </div>

         
          <div className="group rounded-2xl bg-gradient-to-b from-purple-50 to-purple-100 p-6 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <Droplets className="w-10 h-10 text-purple-700 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-purple-800 mb-2">
              Personalized Advice
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Get tailored irrigation, fertilizer & pest control recommendations
              for your farm.
            </p>
          </div>

        
          <div className="group rounded-2xl bg-gradient-to-b from-pink-50 to-pink-100 p-6 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300">
            <Mic className="w-10 h-10 text-pink-700 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-semibold text-pink-800 mb-2">
              Voice Assistance
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              Ask in your language and get AI-powered farming support via app or
              IVR.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-600 to-green-800 text-gray-100">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
     
        <div className="flex flex-col items-start">
          <motion.img
            src="KrishMitra_Logo_Option3.jpg"
            alt="KrishMitra"
            className="w-20 h-20 rounded-md shadow-lg"
            whileHover={{ scale: 1.05 }}
          />
          <p className="mt-3 text-sm text-gray-200 leading-relaxed max-w-xs">
            🌱 Empowering farmers with AI-driven <br />
            insights and smart farming solutions.
          </p>
        </div>

    
        <div className="text-sm">
          <h2 className="text-lg font-semibold text-amber-300 mb-3">
            Contact Us
          </h2>
          <ul className="space-y-2">
            <li className="flex items-center space-x-2">
              <Mail className="w-5 h-5 text-amber-400" />
              <span>sih@gmail.com</span>
            </li>
            <li className="flex items-center space-x-2">
              <Phone className="w-5 h-5 text-amber-400" />
              <span>+91 93512 40931</span>
            </li>
          </ul>
        </div>

      
        <div className="text-center md:text-right text-xs text-gray-300">
          © {new Date().getFullYear()}{" "}
          <span className="text-amber-300 font-bold">KrishMitra</span>. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}