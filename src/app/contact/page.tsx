'use client'
import React from 'react';
import { Meteors } from "@/app/components/ui/meteors";
function ContactPage() {
  return (

    <div className="min-h-screen  flex items-center justify-center px-4">
      <div className="w-full max-w-2xl relative z-100 bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Contact Us</h2>
        
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="mt-1  text-black  w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-1  text-black  w-full p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea 
              placeholder="Your message here..."
              rows={5}
              className="mt-1 w-full text-black p-3 border border-gray-00 rounded-xl focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          Or email us at <a href="mailto:support@example.com" className="text-blue-600 underline">support@example.com</a>
        </div>
      </div>
        <Meteors number={100} />
    </div>
  );
}

export default ContactPage;
