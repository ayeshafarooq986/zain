import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-rose-50">
      {/* Image - Diamond shape (rotated square) */}
      <div className="w-40 h-40 mb-6 overflow-hidden transform rotate-45 border-4 border-rose-500 shadow-xl">
        <img
          src="/front.jpg"
          alt="Contact"
          className="w-full h-full object-cover -rotate-45"
        />
      </div>
      <h1 className="text-3xl font-bold text-rose-700">Contact Us</h1>
      <p className="mt-4 text-rose-900 text-sm max-w-md text-center leading-relaxed">
        Have a question or feedback?  
        Let’s get in touch and work together on amazing ideas.
      </p>
    </div>
  );
}
