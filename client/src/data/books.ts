import type { Book } from "../types";

const IMAGES = ["/Book.png", "/bg.png", "/11498542.jpg"] as const;

export const books: Book[] = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    description:
      "Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.",
    price: 0,
    category: "free",
    genre: "Fiction",
    rating: 4.5,
    pages: 304,
    image: IMAGES[0],
    sampleChapter:
      "Nora Seed stood in the Midnight Library, surrounded by endless shelves. Each spine glowed faintly, whispering the name of a life she might have lived...",
  },
  {
    id: "2",
    title: "Atomic Habits",
    author: "James Clear",
    description:
      "An easy and proven way to build good habits and break bad ones. Tiny changes that deliver remarkable results over time.",
    price: 0,
    category: "free",
    genre: "Self-Help",
    rating: 4.8,
    pages: 320,
    image: IMAGES[1],
    sampleChapter:
      "Every action you take is a vote for the type of person you wish to become. No single instance will transform your beliefs, but as the votes build up, so does the evidence of your new identity.",
  },
  {
    id: "3",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    description:
      "A brief history of humankind — from the Stone Age to the twenty-first century, exploring how Homo sapiens came to dominate the world.",
    price: 0,
    category: "free",
    genre: "History",
    rating: 4.6,
    pages: 443,
    image: IMAGES[2],
    sampleChapter:
      "About 13.5 billion years ago, matter, energy, time and space came into being in what is known as the Big Bang. The story of these fundamental features of our universe is called physics.",
  },
  {
    id: "4",
    title: "Deep Work",
    author: "Cal Newport",
    description:
      "Rules for focused success in a distracted world. Learn how to cultivate deep work and produce at an elite level.",
    price: 0,
    category: "free",
    genre: "Productivity",
    rating: 4.4,
    pages: 296,
    image: IMAGES[0],
    sampleChapter:
      "Deep work is professional activity performed in a state of distraction-free concentration that pushes your cognitive capabilities to their limit.",
  },
  {
    id: "5",
    title: "The Alchemist",
    author: "Paulo Coelho",
    description:
      "A magical story about following your dream. Santiago, an Andalusian shepherd boy, travels from Spain to Egypt in search of treasure.",
    price: 0,
    category: "free",
    genre: "Fiction",
    rating: 4.3,
    pages: 208,
    image: IMAGES[1],
    sampleChapter:
      "The boy's name was Santiago. Dusk was falling as the boy arrived with his herd at an abandoned church. The roof had fallen in long ago, and an enormous sycamore had grown on the spot where the sacristy had once stood.",
  },
  {
    id: "6",
    title: "Clean Code",
    author: "Robert C. Martin",
    description:
      "A handbook of agile software craftsmanship. Learn to write code that is readable, maintainable, and elegant.",
    price: 29.99,
    category: "paid",
    genre: "Technology",
    rating: 4.7,
    pages: 464,
    image: IMAGES[2],
    sampleChapter:
      "The only way to make the deadline — the only way to go fast — is to keep the code as clean as possible at all times.",
  },
  {
    id: "7",
    title: "Design Patterns",
    author: "Gang of Four",
    description:
      "Elements of reusable object-oriented software. The definitive guide to classic design patterns in software engineering.",
    price: 49.99,
    category: "paid",
    genre: "Technology",
    rating: 4.5,
    pages: 395,
    image: IMAGES[0],
    sampleChapter:
      "Designing object-oriented software is hard, and designing reusable object-oriented software is even harder. You must find pertinent objects, factor them into classes at the right granularity, and define class interfaces and inheritance hierarchies.",
  },
  {
    id: "8",
    title: "The Pragmatic Programmer",
    author: "David Thomas & Andrew Hunt",
    description:
      "Your journey to mastery. Tips, tricks, and best practices for becoming a more effective and versatile programmer.",
    price: 39.99,
    category: "paid",
    genre: "Technology",
    rating: 4.8,
    pages: 352,
    image: IMAGES[1],
    sampleChapter:
      "The Pragmatic Programmer is one of those rare tech books you'll read, re-read, and read again over the years. Whether you're new to the field or an experienced practitioner, you'll come away with fresh insights each time.",
  },
  {
    id: "9",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    description:
      "A groundbreaking tour of the mind — two systems that drive the way we think. System 1 is fast, intuitive; System 2 is slower, more logical.",
    price: 24.99,
    category: "paid",
    genre: "Psychology",
    rating: 4.6,
    pages: 499,
    image: IMAGES[2],
    sampleChapter:
      "The psychologist has been fast, thinking — as he had done many times before — how little we know ourselves. How can we be so bad at knowing what will make us happy?",
  },
  {
    id: "10",
    title: "The Lean Startup",
    author: "Eric Ries",
    description:
      "How today's entrepreneurs use continuous innovation to create radically successful businesses. Build-measure-learn methodology.",
    price: 19.99,
    category: "paid",
    genre: "Business",
    rating: 4.4,
    pages: 336,
    image: IMAGES[0],
    sampleChapter:
      "Startup success is not a consequence of good genes or being in the right place at the right time. Startup success can be engineered by following the right process.",
  },
];

export const genres = [...new Set(books.map((b) => b.genre))].sort();

export const getBookById = (id: string): Book | undefined =>
  books.find((b) => b.id === id);

export const getFreeBooks = (): Book[] =>
  books.filter((b) => b.category === "free");

export const getPaidBooks = (): Book[] =>
  books.filter((b) => b.category === "paid");

export const getBooksByGenre = (genre: string): Book[] =>
  books.filter((b) => b.genre.toLowerCase() === genre.toLowerCase());
