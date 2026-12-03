import useTheme from "./hooks/useTheme";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Definition from "./components/Definition";
import Difference from "./components/Difference";
import HowItWorks from "./components/HowItWorks";
import Structure from "./components/Structure";
import Types from "./components/Types";
import LiveEditor from "./components/LiveEditor";
import Steps from "./components/Steps";
import Faq from "./components/Faq";
import Quiz from "./components/Quiz";
import Footer from "./components/Footer";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 dark:bg-slate-900 dark:text-slate-200">
      <a
        href="#asosiy"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Asosiy kontentga o'tish
      </a>

      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main id="asosiy">
        <Hero />
        <Definition />
        <Difference />
        <HowItWorks />
        <Structure />
        <Types />
        <LiveEditor />
        <Steps />
        <Faq />
        <Quiz />
      </main>

      <Footer />
    </div>
  );
}
