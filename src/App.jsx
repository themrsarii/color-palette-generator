
import { useState } from "react";
import Values from "values.js";
import SingleColor from "./SingleColor";
import { MdOutlineColorLens, MdArrowForward } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";

const App = () => {
  const [inputValue, setInputValue] = useState("#F97316");
  const [colors, setColors] = useState(() => new Values("#F97316").all(10));
  const [error, setError] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();

    try {
      const generatedColors = new Values(inputValue).all(10);
      setColors(generatedColors);
      setError(false);
      toast.success("Color palette generated");
    } catch {
      setError(true);
      toast.error("Please enter a valid color");
    }
  };

  return (
    <main className="min-h-screen bg-[#FAFAF8] text-[#202020]">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="border-b border-[#EAEAE6]">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MdOutlineColorLens size={27} />
            <h1 className="text-xl font-bold tracking-tight">
              Color<span className="text-[#E87932]">Studio.</span>
            </h1>
          </div>

          <span className="text-sm text-gray-500">
            Color Palette Generator
          </span>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E87932] mb-4">
            Explore Colors
          </p>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Find the perfect
            <br />
            <span className="text-[#999991]">shade of color.</span>
          </h2>

          <p className="mt-5 text-gray-500 leading-7 max-w-lg">
            Generate beautiful color variations from a single color.
            Explore shades, discover combinations and copy your favorites.
          </p>
        </div>

        {/* Generator */}
        <form
          onSubmit={handleGenerate}
          className="mt-10 bg-white border border-[#EAEAE6] rounded-xl p-3 flex flex-col sm:flex-row gap-3 max-w-2xl"
        >
          <div className="flex-1 flex items-center gap-3 px-3">
            <div
              className="w-9 h-9 rounded-lg border border-black/10 shrink-0"
              style={{ backgroundColor: inputValue }}
            />

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="#F97316"
              className="w-full outline-none text-sm font-medium bg-transparent"
            />
          </div>

          <button
            type="submit"
            className="bg-[#202020] text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 text-sm font-medium hover:bg-[#383838] transition-colors"
          >
            Generate Palette
            <MdArrowForward size={18} />
          </button>
        </form>

        {error && (
          <p className="text-red-600 text-sm mt-3">
            Invalid color. Try a valid HEX, RGB or color name.
          </p>
        )}
      </section>

      {/* Palette */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Your Color Palette</h3>
            <p className="text-sm text-gray-500 mt-1">
              {colors.length} shades generated
            </p>
          </div>

          <span className="text-xs text-gray-400 uppercase tracking-wider">
            Click to copy
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {colors.map((color, index) => (
            <SingleColor hex={color.hex}
              key={`${color.hex}-${index}`}
              {...color}
              type={color.type}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#EAEAE6]">
        <div className="max-w-7xl mx-auto px-6 py-6 text-sm text-gray-400 flex justify-between">
          <p>ColorStudio.</p>
          <p>Made for creative minds.</p>
        </div>
      </footer>
    </main>
  );
};

export default App;
