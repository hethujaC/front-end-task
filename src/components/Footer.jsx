import LogoIcon from "../assets/Logo.png";

export default function Footer() {
  return (
    <footer className="bg-violet-700 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <img src={LogoIcon} alt="" className="" />
          <p className="mt-2 text-sm">
            Your goal is our target. Not anything in between. We use online
            marketing platforms and tools to achieve single objective - your
            business results.{" "}
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Our Technologies</h4>
          <ul className="space-y-1 text-sm">
            <li>ReactJS</li>
            <li>Gatsby</li>
            <li>NextJS</li>
            <li>NodeJS</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Our Services</h4>
          <ul className="space-y-1 text-sm">
            <li>Social Media Marketing</li>
            <li>Web & Mobile App Development</li>
            <li>Data & Analytics</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/20 text-center py-4 text-sm">
        Privacy Policy | Terms & Conditions
      </div>
    </footer>
  );
}
