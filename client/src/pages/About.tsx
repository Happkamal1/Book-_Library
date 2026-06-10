const About = () => {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 md:px-12 py-8">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">About BookVault</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
          BookVault is your premium digital reading library. We believe everyone
          deserves access to great books — whether you want to download free
          samples, purchase digital editions, or order physical copies delivered
          to your home.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-base-200 dark:bg-slate-800 p-6 rounded-xl">
            <div className="text-4xl mb-3">📥</div>
            <h3 className="font-bold text-lg mb-2">Free Downloads</h3>
            <p className="text-sm opacity-70">
              Instantly download sample chapters from our free book collection.
            </p>
          </div>
          <div className="bg-base-200 dark:bg-slate-800 p-6 rounded-xl">
            <div className="text-4xl mb-3">🛒</div>
            <h3 className="font-bold text-lg mb-2">Buy Books</h3>
            <p className="text-sm opacity-70">
              Add premium titles to your cart and checkout securely.
            </p>
          </div>
          <div className="bg-base-200 dark:bg-slate-800 p-6 rounded-xl">
            <div className="text-4xl mb-3">📦</div>
            <h3 className="font-bold text-lg mb-2">Order Delivery</h3>
            <p className="text-sm opacity-70">
              Place orders for physical books with delivery to your address.
            </p>
          </div>
        </div>
        <img
          src="/Book.png"
          alt="BookVault library"
          className="mx-auto mt-12 max-w-sm rounded-2xl shadow-xl"
        />
      </div>
    </div>
  );
};

export default About;
