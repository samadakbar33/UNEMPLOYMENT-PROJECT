import React from "react";
import img1 from "../assets/Images/blog1.jpeg"
import img2 from "../assets/Images/blog2.jpeg"
import img3 from "../assets/Images/blog3.jpeg"
import img4 from "../assets/Images/blog4.jpeg"
import img5 from "../assets/Images/blog5.jpeg"
import img6 from "../assets/Images/blog6.jpeg"
const Blog = () => {
  const posts = [
    {
      id: 1,
      img: img1,
      time: "Sep 2, 2025",
      title: "First Blog Post",
      desc: "This is a bigger description text. It explains the blog in more detail so that it looks nicer and more complete.",
    },
    {
      id: 2,
      img: img2,
      time: "Sep 1, 2025",
      title: "Second Blog Post",
      desc: "Here is another large description for the second blog post. It gives more information about what the reader will find inside.",
    },
    {
      id: 3,
      img: img3,
      time: "Aug 31, 2025",
      title: "Third Blog Post",
      desc: "This third post also has a long description. It shows how much space is given to the text section in each card.",
    },
    {
      id: 4,
      img: img4,
      time: "Aug 31, 2025",
      title: "Third Blog Post",
      desc: "This third post also has a long description. It shows how much space is given to the text section in each card.",
    },
    {
      id: 5,
      img: img5,
      time: "Aug 31, 2025",
      title: "Third Blog Post",
      desc: "This third post also has a long description. It shows how much space is given to the text section in each card.",
    },
    {
      id: 6,
      img: img6,
      time: "Aug 31, 2025",
      title: "Third Blog Post",
      desc: "This third post also has a long description. It shows how much space is given to the text section in each card.",
    },
  ];

  return (
    <div className="p-8">
  \
      <h1 className="text-4xl font-bold text-center mb-10">
        Our Blog
      </h1>

      
      <div className="grid grid-cols-4 gap-8">
        {posts.map((post) => (
          <div key={post.id} className="p-2">
           
            <div>
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-40 object-cover rounded-lg"
              />
            </div>

           
            <div className="mt-2">
              <p className="text-gray-500 text-sm">{post.time}</p>
            </div>

            
            <div className="mt-1">
              <h2 className="text-xl font-semibold">{post.title}</h2>
            </div>

            
            <div className="mt-2">
              <p className="text-gray-700 text-base leading-relaxed">
                {post.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
