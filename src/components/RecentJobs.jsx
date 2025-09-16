import { Link } from "react-router-dom";
import { Heart, MapPin, Facebook, Instagram } from "lucide-react";

export function RecentJobs() {
  const jobs = [
    { id: 1, title: "Frontend Developer", location: "Lahore, Pakistan", type: "Full Time" },
    { id: 2, title: "Graphic Designer", location: "Karachi, Pakistan", type: "Part Time" },
    { id: 3, title: "Backend Developer", location: "Islamabad, Pakistan", type: "Full Time" },
    { id: 4, title: "UI/UX Designer", location: "Rawalpindi, Pakistan", type: "Part Time" },
    { id: 5, title: "Mobile App Developer", location: "Faisalabad, Pakistan", type: "Full Time" },
    { id: 6, title: "Project Manager", location: "Multan, Pakistan", type: "Full Time" },
    { id: 7, title: "Content Writer", location: "Quetta, Pakistan", type: "Remote" },
    { id: 8, title: "SEO Specialist", location: "Peshawar, Pakistan", type: "Full Time" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
       
        <div className="flex justify-between items-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Recent Jobs
          </h2>
          <Link
            to="/post-job"
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-100 transition"
          >
            + Post a Job
          </Link>
        </div>

        
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="relative flex items-center justify-between rounded-xl border border-gray-200 bg-white p-8 shadow-sm hover:shadow-lg transition-all"
            >
              <button className="absolute top-4 right-4 rounded-full p-2 hover:bg-gray-100">
                <Heart className="h-5 w-5 text-gray-500 hover:text-red-500 transition" />
              </button>

             
              <div className="flex items-start gap-6">
                
                <div className="h-14 w-14 flex items-center justify-center rounded-lg bg-gray-100 text-gray-600 font-bold text-lg">
                  {job.title.charAt(0)}
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {job.title}
                  </h3>
                  <div className="flex items-center gap-2 text-base text-gray-600 mt-2">
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-4 text-gray-500">
                    <Facebook size={20} className="cursor-pointer hover:text-blue-600 transition" />
                    <Instagram size={20} className="cursor-pointer hover:text-pink-600 transition" />
                    <span
                      className={`ml-2 inline-block rounded-md border px-3 py-1.5 text-sm font-medium tracking-wide ${
                        job.type === "Full Time"
                          ? "border-green-300 bg-green-50 text-green-700"
                          : job.type === "Part Time"
                          ? "border-yellow-300 bg-yellow-50 text-yellow-700"
                          : "border-blue-300 bg-blue-50 text-blue-700"
                      }`}
                    >
                      {job.type}
                    </span>
                  </div>
                </div>
              </div>

             
              <div>
                <button className="rounded-lg bg-blue-600 px-6 py-2.5 text-base font-semibold text-white shadow-sm hover:bg-blue-700 transition">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
