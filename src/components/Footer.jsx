import React from "react";

const Footer = () => {
  const footerData = [
    {
      title: "For Candidates",
      links: ["Register", "Find Jobs", "News", "Search Jobs", "Contact", "Careers"],
    },
    {
      title: "For Employers",
      links: ["Employer Account", "Clients", "News", "Find Candidates", "Terms & Policies", "Careers"],
    },
    {
      title: "Archives",
      links: ["January 2012", "February 2017", "March 2012", "April 2010"],
    },
    {
      title: "Company",
      links: ["About", "Team", "Terms & Policies", "Contact Us"],
    },
  ];

  return (
    <footer className="bg-gray-800 text-gray-300 py-12">
      <div className="container mx-auto grid grid-cols-5 gap-10 px-8">
       
        {footerData.map((section, index) => (
          <div key={index}>
            <h3 className="text-white font-semibold mb-4">{section.title}</h3>
            <ul className="space-y-2">
              {section.links.map((link, i) => (
                <li key={i} className="hover:text-white cursor-pointer">
                  {link}
                </li>
              ))}
            </ul>
          </div>
        ))}

       
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Info</h3>
          <p>
            <span className="font-medium">Address</span> <br />
            New York - 2398 10 Hadson Carl Street
          </p>
          <p className="mt-3">
            <span className="font-medium">Telephone</span> <br />
            +92 232 305 3930
          </p>
          <p className="mt-3">
            <span className="font-medium">Email</span> <br />
            info@yourdomain.com
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
