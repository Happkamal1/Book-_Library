import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import type { Book } from "../types";
import BookCard from "./BookCard";

interface BookCarouselProps {
  books: Book[];
  title: string;
  subtitle: string;
}

const sliderSettings = {
  dots: true,
  infinite: false,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
    { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },
  ],
};

const BookCarousel = ({ books, title, subtitle }: BookCarouselProps) => {
  if (books.length === 0) return null;

  return (
    <section className="max-w-screen-2xl container mx-auto px-4 md:px-12 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 mt-3 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
      <div className="px-2">
        <Slider {...sliderSettings}>
          {books.map((book) => (
            <div key={book.id} className="px-3 pb-8">
              <BookCard book={book} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default BookCarousel;
