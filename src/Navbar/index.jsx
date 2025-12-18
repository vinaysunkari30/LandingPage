import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { FaApple } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <nav className="fixed w-full z-50 flex justify-between items-center px-5 py-4 shadow-xl">
        <div className="flex justify-center items-center gap-1">
          <FaApple size={45} className="text-orange-400" />
          <span className="text-white text-2xl mt-2 font-bold font-['Courgette'] drop-shadow-[4px_4px_5px_rgba(56,189,248)]">
            17 Pro Max
          </span>
        </div>
        <div className="hidden md:flex gap-2 lg:flex lg:gap-4 text-white font-medium">
          {["Home", "Features", "Specifications", "Design", "Pricing"].map(
            (item) => (
              <button
                key={item}
                className=" text-md lg:text-lg hover:bg-orange-400 rounded-lg px-3 py-1"
              >
                {item}
              </button>
            )
          )}
        </div>
        <div className="relative md:hidden">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="px-3 py-2 rounded-lg hover:bg-orange-400 active:scale-95 transition cursor-pointer"
          >
            <GiHamburgerMenu size={32} className="text-white" />
          </button>
          {isOpen && (
            <div className="absolute right-0 top-full hover:border-1 hover:border-white bg-orange-300 mt-4 w-50 rounded-xl shadow-xl flex flex-col">
              {["Home", "Features", "Specifications", "Design", "Pricing"].map(
                (item) => (
                  <button
                    key={item}
                    className="px-4 py-2 text-white font-['roboto'] text-right text-lg hover:bg-orange-400 rounded-xl cursor-pointer"
                    onClick={() => setIsOpen(false)}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      </nav>

      {/* <nav className="flex justify-between items-center bg-white/1 bg-orange-200 px-5 py-4 fixed w-full shadow-xl border-2 border-white">
        <div className="flex-1">
          <h1 className="text-orange-500 text-2xl text-md-3xl font-bold font-['Courgette'] underline decoration-white">
            I Phone{" "}
            <span
              className="text-white text-md-3xl no-underline drop-shadow-[4px_4px_5px_rgba(56,189,248)]
           drop-shadow-[4px_4px_5px_rgba(56,189,248)]"
            >
              {" "}
              17 Pro Max
            </span>
          </h1>
        </div>
        <div className="flex-1 border-2 border-white flex flex-col items-center justify-center">
          <button
            className="hover:bg-orange-400 rounded-lg px-3 py-1"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <GiHamburgerMenu
              size={33}
              className="text-white md:hidden cursor-pointer active:scale-88"
            />
          </button>
          <div
            className={`flex flex-col md:flex-row justify-around items-center text-white font-medium tracking-wide font-['Roboto'] w-140 gap-2 md:gap-3 p-1 md:inline-block ${
              isOpen ? "block" : "hidden"
            } border-2 border-white`}
          >
            <button className="flex-1 hover:decoration-2 hover:underline hover:bg-orange-400 rounded-lg text-lg text-white cursor-pointer p-1">
              Home
            </button>
            <button className="flex-1 hover:decoration-2 hover:underline hover:bg-orange-400 rounded-lg text-lg text-white cursor-pointer p-1">
              Features
            </button>
            <button className="flex-1 hover:decoration-2 hover:underline hover:bg-orange-400 rounded-lg text-lg text-white cursor-pointer p-1">
              Specifications
            </button>
            <button className="flex-1 hover:decoration-2 hover:underline hover:bg-orange-400 rounded-lg text-lg text-white cursor-pointer p-1">
              Design
            </button>
            <button className="flex-1 hover:decoration-2 hover:underline hover:bg-orange-400 rounded-lg text-lg text-white cursor-pointer p-1">
              Pricing
            </button>
          </div>
        </div>
      </nav> */}
    </>
  );
};

export default Navbar;
