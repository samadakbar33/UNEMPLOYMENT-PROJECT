import { Briefcase, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section
      className="relative h-[85vh] w-full bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      
      <div className="absolute inset-0 bg-black/60"></div>

      
      <div className="relative z-10 px-6 md:px-16 w-full max-w-6xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-10 max-w-2xl text-left">
          Find Your <span className="text-blue-400">Dream Job</span> with Ease
        </h1>

        
        
        <div className="flex flex-col md:flex-row items-center gap-4 bg-white rounded-xl shadow-lg p-6 w-full md:w-[70%]">
          
         
          <div className="relative w-full md:flex-1">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Job Category"
              className="w-full rounded-lg border border-gray-200 pl-10 pr-3 py-3 text-sm outline-none focus:ring-1 focus:ring-blue-500 transition"
            />
          </div>

          
          <div className="relative w-full md:flex-1">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select
              className="w-full rounded-lg border border-gray-200 pl-10 pr-8 py-3 text-sm outline-none focus:ring-1 focus:ring-blue-500 transition cursor-pointer"
              defaultValue=""
            >
              <option value="" disabled>
                Select Location
              </option>
              <option>Karachi, Pakistan</option>
              <option>Lahore, Pakistan</option>
              <option>Islamabad, Pakistan</option>
              <option>Dubai, UAE</option>
              <option>London, UK</option>
              <option>bahawlpur; Pakistan</option>
            </select>
          </div>

         
          <button className="w-full md:w-auto rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition">
            Find Jobs
          </button>
        </div>
      </div>
    </section>
  );
}
