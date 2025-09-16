import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";


export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: "Home" },
    { to: "/jobs", label: "Jobs" },
    { to: "/companies", label: "Companies" },
    { to: "/about", label: "About" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
    
        <div className="flex items-center gap-2">
     
          <Link to="/" className="flex items-center gap-2">
            <span className="font-semibold text-3xl tracking-tight">JobStart</span>
          </Link>
        </div>

    
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium rounded-xl transition hover:bg-gray-100 ${
                  isActive ? "text-black" : "text-gray-600"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}

       
          <Link
          
            className="ml-2 inline-flex items-center rounded-2xl border border-gray-900 px-4 py-2 text-sm font-semibold transition hover:bg-gray-900 hover:text-white"
          >
            Post a Job
          </Link>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-xl p-2 md:hidden hover:bg-gray-100"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

    
      <div
        className={`md:hidden border-t bg-white transition-[max-height] duration-300 overflow-hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 md:px-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              {l.label}
            </Link>
          ))}

          <Link
            to=""
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex items-center justify-center rounded-2xl border border-gray-900 px-4 py-2 text-sm font-semibold hover:bg-gray-900 hover:text-white"
          >
            Post a Job
          </Link>
        </div>
      </div>
    </header>
  );
}
