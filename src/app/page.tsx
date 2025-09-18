const HomePage = () => {
  return (
    <div className="text-center">
      <img
        src="/inc.jpg"
        alt="Home"
        className="mx-auto rounded-2xl shadow-lg mb-8 w-80 max-w-2xl"
      />
      <h2 className="text-3xl font-bold">Welcome to My Website "We create modern, fast and responsive websites to grow your business online."</h2>
      <p className="text-pink-600 mt-8">
        This is the Home page built with Next.js 15 and TailwindCSS.
      </p>
    </div>
  );
};

export default HomePage;