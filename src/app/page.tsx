import Image from "next/image";
import WhatsAppButton from "../components/WhatsAppButton";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* Background with animated circles */}
      <div className="background-container">
        <div className="animated-circle circle-1"></div>
        <div className="animated-circle circle-2"></div>
        <div className="animated-circle circle-3"></div>
        <div className="animated-circle circle-4"></div>
        <div className="animated-circle circle-5"></div>
        <div className="animated-circle circle-6"></div>
        <div className="animated-circle circle-7"></div>
      </div>

      {/* WhatsApp Button */}
      <WhatsAppButton />

      {/* Main content */}
      <div className="flex flex-col items-center justify-center min-h-screen w-full px-4 relative z-10">
        <div className="flex flex-col items-center justify-center max-w-2xl">
        <div className="flex flex-col items-center gap-2">
          <Image
            src="/logo.png"
            alt="Company Logo"
            width={512}
            height={512}
            priority
            className="w-64 h-32 md:w-80 md:h-48 xl:w-96 xl:h-60 object-contain drop-shadow-2xl"
          />          
        </div>

        <div className="flex flex-col items-center gap-4 pt-8 border-t border-slate-200 dark:border-slate-700 w-full">
          <p className="text-slate-700 dark:text-slate-300 font-semibold text-lg">
            uma parceira
          </p>
          
          <div className="flex items-center gap-3">
            <Link href="https://atomo.tec.br" target="_blank" rel="noopener noreferrer">
            <Image
              src="/atomo_logo.png"
              alt="Partner Logo"
              width={112}
              height={112}
              className="w-20 h-20 md:w-24 md:h-24 xl:w-28 xl:h-28 object-contain drop-shadow-lg"
            />
            </Link>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}
