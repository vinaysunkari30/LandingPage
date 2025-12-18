import Navbar from "./Navbar";

const App = () => {
  return (
    <div className="h-100% w-full bg-no-repeat bg-position-left md:pb-5 pb-8 bg-cover bg-[url('https://i.pcmag.com/imagery/reviews/01rQEtGKsivDTVkxZlfMJ7C-1..v1758055360.jpg')]">
      <Navbar />
      <div className="pt-30 flex flex-col md:flex md:flex-row justify-center justify-center items-center px-5 gap-3">
        <div className="w-full h-100% order-1 md:order">
          <h1 className="text-orange-400 text-3xl md:text-4xl text-center md:text-right font-semibold font-['Courgette']">IPhone 17 Pro Max</h1>
          <h1 className="font-semibold text-3xl md:text-3xl text-center md:text-right text-white font-['Satisfy'] tracking-widest leading-18">Built to Be Iconic</h1>
          <h1 className="font-semibold text-3xl md:text-3xl text-center md:text-right text-white font-['Satisfy'] tracking-widest leading-8">Crafted for the Next Generation</h1>
          <div className="flex md:justify-end justify-center items-center mt-4">
            <button className="bg-orange-400 text-white text-2xl font-semibold font-['Satisfy'] tracking-widest rounded-xl cursor-pointer active:scale-88 transition active:shadow-[0px_6px_15px_orange] px-5 py-2">Explore</button>
          </div>
        </div>
        <div className="w-full flex justify-center items-center order md:order-1 mt-3">
          <img className="w-80" src="/IPhone2.png" />
        </div>
      </div>
    </div>
  );
};

export default App;
