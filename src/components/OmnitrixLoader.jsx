import { useEffect, useState } from "react";

export default function OmnitrixLoader({ onFinish }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            onFinish();
          }, 500);

          return 100;
        }

        return prev + 2;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-green-500/20 blur-[150px] rounded-full"></div>

      {/* Omnitrix */}
      <div className="relative">

        <img
          src="./public/omnitrix.png"
          alt="Omnitrix"
          className="w-48 h-48 animate-spin-slow"
        />

        <div className="absolute inset-0 rounded-full border-4 border-green-400 animate-ping"></div>

      </div>

      {/* Loading Text */}
      <h1 className="text-green-400 text-4xl font-bold mt-10 tracking-widest">
        OMNITRIX ACTIVATING
      </h1>

      <p className="text-gray-400 mt-3">
        Loading Portfolio...
      </p>

      {/* Progress Bar */}
      <div className="w-72 h-3 bg-zinc-800 rounded-full overflow-hidden mt-8">
        <div
          className="h-full bg-green-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="text-green-400 mt-4 font-bold">
        {progress}%
      </span>
    </div>
  );
}