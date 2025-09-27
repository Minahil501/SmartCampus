import HeroImage from "../assets/hero.jpeg";
import Button from "../components/Button.jsx";
import { ReactTyped } from "react-typed";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full flex flex-col justify-center items-center ">
      <img
        src={HeroImage}
        alt="HeroImage"
        className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl object-contain"
      />
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold italic font-sans text-orange-500 mt-6">
        SmartCampus
      </h1>
      <ReactTyped
        className="italic text-gray-700 text-lg sm:text-xl md:text-2xl lg:text-3xl mt-3"
        strings={[
          '"Modern solution for academic workflows"',
          "Manage everything in one place",
        ]}
        typeSpeed={40}
        backSpeed={40}
        backDelay={700}
        // loop
      />
    <Button text="Register Now" px="px-6" py="py-4" /> 
    </div>
  );
}
