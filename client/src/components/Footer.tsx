import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-base-200 dark:bg-slate-900 text-base-content">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-primary">Book</span>Vault
            </h3>
            <p className="text-sm opacity-70">
              Your premium digital reading library. Download free books, buy
              premium titles, and order physical copies.
            </p>
          </div>
          <nav>
            <h6 className="footer-title">Browse</h6>
            <ul className="space-y-2">
              <li>
                <NavLink to="/books" className="link link-hover">
                  All Books
                </NavLink>
              </li>
              <li>
                <NavLink to="/free-books" className="link link-hover">
                  Free Downloads
                </NavLink>
              </li>
              <li>
                <NavLink to="/paid-books" className="link link-hover">
                  Shop
                </NavLink>
              </li>
              <li>
                <NavLink to="/genres" className="link link-hover">
                  Genres
                </NavLink>
              </li>
            </ul>
          </nav>
          <nav>
            <h6 className="footer-title">Account</h6>
            <ul className="space-y-2">
              <li>
                <NavLink to="/signup" className="link link-hover">
                  Sign Up
                </NavLink>
              </li>
              <li>
                <NavLink to="/cart" className="link link-hover">
                  Cart
                </NavLink>
              </li>
              <li>
                <NavLink to="/orders" className="link link-hover">
                  My Orders
                </NavLink>
              </li>
              <li>
                <NavLink to="/request" className="link link-hover">
                  Request a Book
                </NavLink>
              </li>
            </ul>
          </nav>
          <form
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <h6 className="footer-title">Newsletter</h6>
            <p className="text-sm opacity-70 mb-3">
              Get new book releases in your inbox.
            </p>
            <div className="join w-full">
              <input
                type="email"
                placeholder="you@email.com"
                className="input input-bordered join-item w-full"
                required
              />
              <button type="submit" className="btn btn-primary join-item">
                Join
              </button>
            </div>
          </form>
        </div>
        <div className="border-t border-base-300 mt-10 pt-6 text-center text-sm opacity-60">
          © {new Date().getFullYear()} BookVault. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
