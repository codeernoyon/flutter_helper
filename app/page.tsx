import HomeScreen from "./components/HomeScreen";

export default function Home() {
  return (
    <main>
      <HomeScreen />
      <footer className="text-center py-10 text-slate-400 text-sm border-t border-slate-200 bg-[#F8FAFC]">
        Built with ❤️ by{" "}
        <span className="font-bold text-slate-600 underline">Noyon Islam</span>
      </footer>
    </main>
  );
}
