import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="max-w-screen-2xl container mx-auto md:px-12 px-4 flex flex-col md:flex-row py-24 md:py-32">
      <div className="w-full md:order-1 order-2 md:w-1/2 mt-8 md:mt-16">
        <div className="space-y-8">
          <span className="badge badge-primary badge-lg">BookVault</span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            Your Digital
            <span className="text-primary"> Reading Library</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Discover thousands of books. Download free titles instantly or
            purchase premium reads. Order physical copies delivered to your door.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/books" className="btn btn-primary btn-lg">
              Browse Books
            </Link>
            <Link to="/free-books" className="btn btn-outline btn-lg">
              Free Downloads
            </Link>
          </div>
          <div className="flex gap-8 pt-4">
            <div>
              <p className="text-3xl font-bold text-primary">500+</p>
              <p className="text-sm text-gray-500">Books</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">50+</p>
              <p className="text-sm text-gray-500">Genres</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-primary">Free</p>
              <p className="text-sm text-gray-500">Downloads</p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full order-1 md:order-2 md:w-1/2 flex justify-center items-center">
        <img
          src="/bg.png"
          alt="BookVault reading library"
          className="max-w-md w-full rounded-2xl shadow-2xl"
        />
      </div>
    </section>
  );
};

export default Hero;
