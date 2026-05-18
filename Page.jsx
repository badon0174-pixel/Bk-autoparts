export default function MotorcyclePartsWebsite() { const orders = [ { id: 1, customer: 'Rahim Ahmed', product: 'Brake Pad', payment: 'Paid', status: 'Pending', }, { id: 2, customer: 'Karim Hasan', product: 'Chain Set', payment: 'Paid', status: 'Confirmed', }, ]; return ( <div className="min-h-screen bg-gray-100 text-gray-900"> {/* Header */} <header className="bg-black text-white p-5 shadow-lg"> <div className="max-w-6xl mx-auto flex justify-between items-center"> <h1 className="text-3xl font-bold">BK Auto Parts</h1> <nav className="space-x-5 text-lg"> <a href="#products" className="hover:text-yellow-400">পণ্য</a> <a href="#order" className="hover:text-yellow-400">অর্ডার</a> <a href="#contact" className="hover:text-yellow-400">Contact Us</a> </nav> </div> </header>

{/* Hero Section */}
  <section className="bg-gradient-to-r from-black to-gray-800 text-white py-20 px-6 text-center">
    <h2 className="text-5xl font-bold mb-4">Premium Motorcycle Parts Collection</h2>
    <p className="text-xl mb-6">Fast Delivery Anywhere in Bangladesh</p>
    <a
      href="#order"
      className="bg-yellow-400 text-black px-8 py-3 rounded-2xl text-lg font-semibold hover:bg-yellow-300"
    >
      এখনই অর্ডার করুন
    </a>
  </section>

  {/* Products */}
  <section id="products" className="max-w-6xl mx-auto py-16 px-6">
    <div className="text-center mb-8">
      <p className="text-gray-600 text-lg">High Quality Genuine Bike Parts at Affordable Prices</p>
    </div>
    <h3 className="text-4xl font-bold text-center mb-12">Featured Products</h3>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          name: 'ব্রেক প্যাড',
          price: '৳ ১২০০',
          image:
            'https://images.unsplash.com/photo-1517846693594-1567da72af75?q=80&w=1200&auto=format&fit=crop',
        },
        {
          name: 'চেইন সেট',
          price: '৳ ২৫০০',
          image:
            'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
        },
        {
          name: 'ইঞ্জিন অয়েল',
          price: '৳ ৯০০',
          image:
            'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1200&auto=format&fit=crop',
        },
      ].map((product, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-56 object-cover"
          />
          <div className="p-5">
            <h4 className="text-2xl font-bold mb-2">{product.name}</h4>
            <p className="text-lg text-gray-600 mb-4">{product.price}</p>
            <button className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800">
              Order Now
            </button>
          </div>
        </div>
      ))}
    </div>
  </section>

  {/* Order Form */}
  <section id="order" className="bg-white py-16 px-6">
    <div className="max-w-3xl mx-auto mb-8 bg-pink-50 border border-pink-200 p-6 rounded-3xl shadow-lg text-center">
      <h3 className="text-3xl font-bold text-pink-600 mb-3">bKash Payment</h3>
      <p className="text-lg text-gray-700 mb-2">Send Payment to:</p>
      <p className="text-4xl font-extrabold text-black">01982436796</p>
      <p className="mt-3 text-gray-600">After payment, confirm your order below.</p>
    </div>
    <div className="max-w-3xl mx-auto bg-gray-50 p-8 rounded-3xl shadow-xl">
      <h3 className="text-4xl font-bold text-center mb-8">অর্ডার কনফার্ম করুন</h3>

      <form className="space-y-5">
        <div className="grid md:grid-cols-2 gap-4">
        <input
            type="text"
            placeholder="আপনার নাম"
            className="w-full p-4 border rounded-2xl"
          />

          <input
            type="email"
            placeholder="আপনার ইমেইল"
            className="w-full p-4 border rounded-2xl"
          />

        </div>

        <input
          type="tel"
          placeholder="মোবাইল নাম্বার"
          className="w-full p-4 border rounded-2xl"
        />

        <input
          type="text"
          placeholder="পণ্যের নাম"
          className="w-full p-4 border rounded-2xl"
        />

        <input
          type="text"
          placeholder="bKash Transaction ID"
          className="w-full p-4 border rounded-2xl"
        />

        <textarea
          placeholder="আপনার ঠিকানা"
          className="w-full p-4 border rounded-2xl h-32"
        ></textarea>

        <div className="flex gap-4">
          <button
            type="button"
            className="w-full bg-green-500 text-white py-4 rounded-2xl text-lg font-bold hover:bg-green-600"
          >
            WhatsApp Order
          </button>

          <button
            type="submit"
          className="w-full bg-yellow-400 text-black py-4 rounded-2xl text-xl font-bold hover:bg-yellow-300"
        >
          অর্ডার কনফার্ম করুন
        </button>
      </form>
    </div>
  </section>

  {/* Contact */}
  <section id="contact" className="bg-black text-white py-12 text-center">
    <div className="mb-5">
      <a
        href="https://wa.me/8801982436796"
        target="_blank"
        className="bg-green-500 px-6 py-3 rounded-2xl text-lg font-bold hover:bg-green-600"
      >
        Chat on WhatsApp
      </a>
    </div>
    <h3 className="text-3xl font-bold mb-4">Contact Us</h3>
    <p className="text-lg">📞 01982436796</p>
    <p className="text-lg">📍 ঢাকা, বাংলাদেশ</p>
  </section>
      {/* Admin Panel */}
  <section className="bg-gray-900 text-white py-16 px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-10">Admin Panel</h2>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-black p-6 rounded-3xl shadow-lg text-center">
          <h3 className="text-2xl font-bold">Total Orders</h3>
          <p className="text-5xl mt-3 font-extrabold text-yellow-400">25</p>
        </div>

        <div className="bg-black p-6 rounded-3xl shadow-lg text-center">
          <h3 className="text-2xl font-bold">Products</h3>
          <p className="text-5xl mt-3 font-extrabold text-yellow-400">120</p>
        </div>

        <div className="bg-black p-6 rounded-3xl shadow-lg text-center">
          <h3 className="text-2xl font-bold">Pending Orders</h3>
          <p className="text-5xl mt-3 font-extrabold text-yellow-400">8</p>
        </div>
      </div>

      <div className="bg-white text-black rounded-3xl p-6 overflow-x-auto shadow-2xl">
        <h3 className="text-3xl font-bold mb-6">Recent Orders</h3>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-4">Order ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Product</th>
              <th className="p-4">Payment</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b">
                <td className="p-4">#{order.id}</td>
                <td className="p-4">{order.customer}</td>
                <td className="p-4">{order.product}</td>
                <td className="p-4">{order.payment}</td>
                <td className="p-4">
                  <span className="bg-yellow-400 text-black px-4 py-2 rounded-xl font-semibold">
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
</div>

); }