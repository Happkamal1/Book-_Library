import Hero from "../components/Hero";
import BookCarousel from "../components/BookCarousel";
import { getFreeBooks, getPaidBooks } from "../data/books";

const Home = () => {
  return (
    <>
      <Hero />
      <BookCarousel
        books={getFreeBooks()}
        title="Free Books"
        subtitle="Download these titles instantly — no payment required."
      />
      <BookCarousel
        books={getPaidBooks().slice(0, 4)}
        title="Premium Collection"
        subtitle="Purchase and order physical copies of our best-selling books."
      />
    </>
  );
};

export default Home;
