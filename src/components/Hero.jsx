import HeroIcon from "../assets/Hero Image.png";

export default function Hero() {
  return (
    <section
      className="bg-cover bg-center h-[500px] flex items-center"
      style={{
        backgroundImage: `url(${HeroIcon})`,
      }}
    >
      <div className="bg-gradient-to-r from-[#04c3b3] to-[#01d5e1] p-6 max-w-lg ml-4 rounded shadow-lg">
        <h2 className="text-white text-2xl font-bold mb-4">
          We Crush Your Competitors, Goals, And Sales Records – Without The B.S.
        </h2>
        <button className="bg-orange-400 text-white px-4 py-2 rounded">
          GET FREE CONSULTATION
        </button>
      </div>
    </section>
  );
}
