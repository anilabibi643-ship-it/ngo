export default function Home() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Banner Image */}
      <img
        src="/ngo.jpg"
        // 👆 yahan apni NGO / Charity related image ka link ya /public/ngo.jpg use karen
        alt="NGO Charity Banner"
        className="w-full h-[450px] object-cover rounded-2xl shadow-lg mb-8"
      />

      {/* Banner Details */}
      <div className="bg-white p-8 rounded-2xl shadow text-center">
        <h2 className="text-4xl font-bold text-green-700 mb-6">
          Together for a Better Future
        </h2>
        <p className="text-gray-700 text-lg mb-6">
          Join us in making the world a better place. Your support helps provide education, 
          food, and shelter to children and families in need. Every contribution counts!
        </p>
        <button className="bg-green-700 text-white px-8 py-4 rounded-lg shadow hover:bg-green-800 text-lg">
          Donate Now
        </button>
      </div>
    </div>
  );
}
