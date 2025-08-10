import ImageOne from "../assets/image 1.png";
import ImageTwo from "../assets/image 2.png";

export default function Services() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      {/* Service 1 */}
      <div className="md:flex items-center gap-8">
        <img src={ImageTwo} alt="Web Dev" className="w-32 mx-auto" />
        <div>
          <h3 className="text-xl font-bold text-violet-700">
            Web & Mobile App Development
          </h3>
          <p className="mt-2 text-gray-700">
            Your web and mobile Apps are pieces of the puzzle to grow your
            business. We use frameworks which tailor content and engagement
            methods to respond to different intents shown by your potential
            customers who interact with your business online.
          </p>
          <button className="mt-4 bg-orange-400 text-white px-4 py-2 rounded">
            LEARN MORE
          </button>
        </div>
      </div>

      {/* Service 2 */}
      <div className="md:flex items-center gap-8 flex-row-reverse">
        <img src={ImageOne} alt="Strategy" className="w-32 mx-auto" />
        <div>
          <h3 className="text-xl font-bold text-violet-6+700">
            Digital Strategy Consulting
          </h3>
          <p className="mt-2 text-gray-700">
            Your digital strategy should complement the overall marketing
            strategy of the company. In online marketing, each component will
            never work in isolation and every business needs a different mix. We
            provide a clear concept and strategic overview to find the most
            efficient model for your business.
          </p>
          <button className="mt-4 bg-orange-400 text-white px-4 py-2 rounded">
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
}
