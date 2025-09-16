import React from "react";
import { Briefcase, Users, Rocket, Target, BookOpen, Lightbulb, Shield, Globe } from "lucide-react";

const HexagonIcon = ({ children }) => {
  return (
    <div className="relative w-20 h-20 flex items-center justify-center">
      
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0"
        fill="#d1d5db" 
        stroke="black"
        strokeWidth="2"
      >
        <polygon points="50,5 93,25 93,75 50,95 7,75 7,25" />
      </svg>

      
      <div className="relative text-black">{children}</div>
    </div>
  );
};

const WhyJobstart = () => {
  const items = [
    {
      id: 1,
      icon: <Briefcase className="w-9 h-9" strokeWidth={1} />,
      title: "Career Growth",
      desc: "Jobstart provides unmatched career growth opportunities. With expert mentors, professional networks, and hands-on experience, you gain skills that prepare you for long-term success in your career journey.",
    },
    {
      id: 2,
      icon: <Users className="w-9 h-9" strokeWidth={1} />,
      title: "Networking",
      desc: "Build meaningful professional connections with peers and mentors. Networking helps you find better opportunities and exchange valuable insights.",
    },
    {
      id: 3,
      icon: <Rocket className="w-9 h-9" strokeWidth={1} />,
      title: "Fast-Track Success",
      desc: "With Jobstart, you accelerate your path to success through hands-on training, expert guidance, and innovative tools.",
    },
    {
      id: 4,
      icon: <Target className="w-9 h-9" strokeWidth={1} />,
      title: "Goal Oriented",
      desc: "Set clear career goals and achieve them with Jobstart’s structured programs and dedicated mentorship support.",
    },
    {
      id: 5,
      icon: <BookOpen className="w-9 h-9" strokeWidth={1} />,
      title: "Learning Resources",
      desc: "Access a wide range of curated resources that enhance your skills and keep you updated with the latest industry trends.",
    },
    {
      id: 6,
      icon: <Lightbulb className="w-9 h-9" strokeWidth={1} />,
      title: "Innovative Ideas",
      desc: "Jobstart encourages creativity and innovation, giving you the freedom to explore and build groundbreaking ideas.",
    },
    {
      id: 7,
      icon: <Shield className="w-9 h-9" strokeWidth={1} />,
      title: "Secure Future",
      desc: "A stable and secure career path is ensured through trusted partnerships and verified opportunities.",
    },
    {
      id: 8,
      icon: <Globe className="w-9 h-9" strokeWidth={1} />,
      title: "Global Reach",
      desc: "With Jobstart, you connect with global opportunities and expand your career beyond boundaries.",
    },
  ];

  return (
    <div className="mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center mb-10">Why Jobstart</h2>

      <div className="grid grid-cols-1  lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="border border-black p-6 flex flex-col hover:border-blue-500 transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <HexagonIcon>{item.icon}</HexagonIcon>
              <h3 className="text-2xl font-semibold">{item.title}</h3>
            </div>

            <p className="text-gray-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyJobstart;
