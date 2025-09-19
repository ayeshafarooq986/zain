const About = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center bg-lime-50">
      {/* Image - Rounded-xl */}
      <img
        src="/front.jpg"
        alt="About"
        width={160}
        height={160}
        className="rounded-xl border-4 border-lime-500 shadow-lg mb-6"
      />
      <h2 className="text-3xl font-semibold text-lime-700">About Us</h2>
      <p className="mt-4 text-lime-800 text-base max-w-sm text-center">
        Here you can learn more about us and our projects.  
        We love crafting clean and user-friendly applications.
      </p>
    </section>
  );
};

export default About;
