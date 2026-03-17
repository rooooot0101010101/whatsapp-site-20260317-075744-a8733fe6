import React from 'react';

const Page = () => {
  return (
    <div className="bg-gray-900 text-white">
      <header className="fixed top-0 left-0 w-full bg-gray-800 z-10 p-4">
        <nav className="flex justify-between">
          <h1 className="text-2xl font-bold">Rahul Fitness Coach</h1>
          <ul className="flex space-x-6">
            <li><a href="#home" className="hover:text-secondary">Home</a></li>
            <li><a href="#about" className="hover:text-secondary">About</a></li>
            <li><a href="#programs" className="hover:text-secondary">Programs</a></li>
            <li><a href="#transformations" className="hover:text-secondary">Transformations</a></li>
            <li><a href="#pricing" className="hover:text-secondary">Pricing</a></li>
            <li><a href="#contact" className="hover:text-secondary">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main className="pt-20">
        <section id="home" className="py-20 text-center">
          <h2 className="text-4xl font-bold mb-4">Welcome to Rahul Fitness</h2>
          <p className="mb-6">Transform your body and mind with personalized training.</p>
          <a href="#contact" className="bg-secondary text-white py-2 px-4 rounded hover:bg-orange-500">Get Started</a>
        </section>

        <section id="about" className="py-20 px-4">
          <h2 className="text-3xl font-bold mb-8">About the Trainer</h2>
          <h3 className="text-xl font-semibold">Trainer Bio</h3>
          <p className="mb-4">Rahul is a certified fitness coach with over 10 years of experience.</p>
          <h3 className="text-xl font-semibold">Qualifications</h3>
          <p className="mb-4">Certified in Nutrition, Personal Training, and Group Fitness.</p>
          <h3 className="text-xl font-semibold">Philosophy</h3>
          <p>Fitness is a journey, not a destination. Let's make it enjoyable!</p>
        </section>

        <section id="programs" className="py-20 px-4 bg-gray-800">
          <h2 className="text-3xl font-bold mb-8">Training Programs</h2>
          <h3 className="text-xl font-semibold">Program Overview</h3>
          <p className="mb-4">We offer tailored programs to meet individual fitness goals.</p>
          <h3 className="text-xl font-semibold">Individual Programs</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-700 p-4 rounded-lg">
              <h4 className="font-bold">Weight Loss</h4>
              <p>Achieve your ideal weight with structured workouts and meal plans.</p>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg">
              <h4 className="font-bold">Muscle Gain</h4>
              <p>Build muscle effectively with targeted strength training.</p>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg">
              <h4 className="font-bold">Endurance Training</h4>
              <p>Increase your stamina with specialized cardio workouts.</p>
            </div>
          </div>
          <h3 className="text-xl font-semibold mt-8">Testimonials</h3>
          <p>"Rahul's coaching changed my life!"</p>
        </section>

        <section id="transformations" className="py-20 px-4">
          <h2 className="text-3xl font-bold mb-8">Client Transformations</h2>
          <div className="flex flex-wrap gap-4">
            <img src="/placeholders/transformation1.svg" alt="Before and After" className="w-1/2 sm:w-1/3 rounded-lg" />
            <img src="/placeholders/transformation2.svg" alt="Before and After" className="w-1/2 sm:w-1/3 rounded-lg" />
            <img src="/placeholders/transformation3.svg" alt="Before and After" className="w-1/2 sm:w-1/3 rounded-lg" />
          </div>
        </section>

        <section id="pricing" className="py-20 px-4 bg-gray-800">
          <h2 className="text-3xl font-bold mb-8">Pricing Plans</h2>
          <h3 className="text-xl font-semibold">Pricing Overview</h3>
          <p className="mb-4">Affordable rates for quality training.</p>
          <h3 className="text-xl font-semibold">Membership Plans</h3>
          <ul className="list-disc ml-6">
            <li>Monthly Plan - $99</li>
            <li>Quarterly Plan - $249</li>
            <li>Annual Plan - $899</li>
          </ul>
          <h3 className="text-xl font-semibold mt-8">Special Offers</h3>
          <p>Sign up now for a free consultation!</p>
        </section>

        <section id="contact" className="py-20 px-4">
          <h2 className="text-3xl font-bold mb-8">Contact Us</h2>
          <form className="bg-gray-700 p-6 rounded-lg">
            <input type="text" placeholder="Your Name" className="w-full mb-4 p-2 rounded" required />
            <input type="email" placeholder="Your Email" className="w-full mb-4 p-2 rounded" required />
            <textarea placeholder="Your Message" className="w-full mb-4 p-2 rounded" rows={4} required></textarea>
            <button type="submit" className="bg-secondary text-white py-2 px-4 rounded hover:bg-orange-500">Send Message</button>
          </form>
          <div className="mt-8">
            <h3 className="text-xl font-semibold">Location</h3>
            <p>123 Fitness Lane, Muscle City</p>
            <h3 className="text-xl font-semibold mt-4">Follow Us</h3>
            <p>Instagram | Facebook | Twitter</p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-800 p-4 text-center">
        <p>&copy; 2023 Rahul Fitness Coach. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Page;