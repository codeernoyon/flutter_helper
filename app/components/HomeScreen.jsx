"use client";

import {
  Check,
  ChevronRight,
  Copy,
  Layers,
  Layout,
  Menu,
  Search,
  Terminal, // English comment: Adding Menu icon
  X, // English comment: Adding Close icon
} from "lucide-react";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { flutterData } from "../data/flutter_data";

const HomeScreen = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedText, setCopiedText] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // English comment: Mobile sidebar state

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedText(code);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const filteredData = flutterData
    .map((widget) => ({
      ...widget,
      parameters: widget.parameters.filter(
        (param) =>
          (selectedCategory === "All" ||
            widget.category === selectedCategory) &&
          (param.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            widget.category.toLowerCase().includes(searchTerm.toLowerCase()))
      ),
    }))
    .filter((widget) => widget.parameters.length > 0);

  const categories = ["All", ...flutterData.map((d) => d.category)];

  // English comment: Helper function to handle category selection on mobile
  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    setIsSidebarOpen(false); // Close menu on select
  };

  return (
    <div className="h-screen w-full bg-[#F8FAFC] flex flex-col md:flex-row overflow-hidden relative">
      {/* --- MOBILE OVERLAY --- */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* --- SIDEBAR --- */}
      <aside
        className={`
        fixed md:relative inset-y-0 left-0 w-72 md:w-64 bg-white border-r border-slate-200 
        flex flex-col shrink-0 z-50 transform transition-transform duration-300 ease-in-out
        ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }
      `}
      >
        <div className="p-6 flex items-center justify-between border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg">
              <Layers className="text-white w-5 h-5" />
            </div>
            <h1 className="font-black text-slate-800 tracking-tighter italic font-mono">
              FLUTTER<span className="text-blue-600">LAB</span>
            </h1>
          </div>
          {/* English comment: Close button for mobile */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden p-2 text-slate-400"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto no-scrollbar">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 mb-4">
            Widgets List
          </p>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-blue-50 text-blue-600 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              }`}
            >
              <div className="flex items-center gap-3 font-mono">
                <Layout
                  className={`w-4 h-4 ${
                    selectedCategory === cat
                      ? "text-blue-600"
                      : "text-slate-300"
                  }`}
                />
                {cat}
              </div>
              {selectedCategory === cat && <ChevronRight className="w-4 h-4" />}
            </button>
          ))}
        </nav>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Header with Hamburger */}
        <header className="bg-white/80 backdrop-blur-md p-4 border-b border-slate-100 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            {/* English comment: Hamburger Menu Button for mobile */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 bg-slate-50 border border-slate-200 rounded-xl shadow-sm text-slate-600 active:scale-95 transition-transform"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* English comment: Logo visible only on mobile header */}
            <div className="flex items-center gap-2 md:hidden">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Layers className="text-white w-4 h-4" />
              </div>
              <h1 className="font-black text-slate-800 tracking-tighter italic font-mono text-sm">
                FLUTTER<span className="text-blue-600">LAB</span>
              </h1>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-50 sm:max-w-md group">
            {/* Search Icon with dynamic color change */}
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-blue-500 group-focus-within:scale-110 transition-all duration-300 z-10" />

            <input
              type="text"
              placeholder={`SEARCH IN ${selectedCategory.toUpperCase()}...`}
              className="w-full pl-12 pr-4 py-2.5 bg-slate-100/50 backdrop-blur-sm border-2 border-transparent rounded-2xl 
               text-[11px] font-bold font-mono tracking-widest text-slate-700
               placeholder:text-slate-400 placeholder:font-bold
               hover:bg-slate-100/80
               focus:bg-white focus:border-blue-500/20 focus:ring-[6px] focus:ring-blue-500/5 
               focus:shadow-[0_10px_25px_-5px_rgba(59,130,246,0.1)]
               outline-none transition-all duration-300 uppercase"
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* English Comment: Subtle shortcut hint visible only on desktop */}
            <div className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 items-center gap-1 px-2 py-1 bg-white border border-slate-200 rounded-lg shadow-sm pointer-events-none group-focus-within:opacity-0 transition-opacity">
              <span className="text-[9px] font-black text-slate-400">⌘</span>
              <span className="text-[9px] font-black text-slate-400">K</span>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-10 no-scrollbar scroll-smooth">
          <div className="max-w-6xl mx-auto w-full">
            {filteredData.length === 0 && (
              <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                <Terminal className="text-slate-200 w-16 h-16 mx-auto mb-4" />
                <p className="text-slate-400 font-bold">No results found.</p>
              </div>
            )}

            {filteredData.map((widget, wIndex) => (
              <section
                key={wIndex}
                className="mb-16 animate-in fade-in duration-500"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-6 w-1.5 bg-blue-600 rounded-full"></div>
                  <h2 className="text-2xl font-black text-slate-800 tracking-tighter font-mono italic">
                    {widget.category}()
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {widget.parameters.map((param, pIndex) => (
                    <div
                      key={pIndex}
                      className="bg-white rounded-[40px] p-6 shadow-sm border border-slate-50 hover:shadow-xl hover:shadow-blue-100 transition-all duration-300 flex flex-col h-full"
                    >
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-blue-600 font-mono font-bold text-[14px] bg-blue-50 px-3 py-1 rounded-full italic">
                          @{param.name}
                        </span>
                        <button
                          onClick={() => handleCopy(param.code)}
                          className="p-2 hover:bg-blue-50 rounded-xl transition-all text-slate-300 hover:text-blue-600"
                        >
                          {copiedText === param.code ? (
                            <Check className="w-4 h-4 text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <p className="text-slate-500 mb-6 text-[15px] font-medium min-h-10 font-mono">
                        {param.desc}
                      </p>

                      <div className="mt-auto rounded-[20px] overflow-hidden shadow-2xl border border-slate-800 bg-[#1E1E1E]">
                        <div className="px-4 py-2 flex gap-1.5 border-b border-white/5 bg-[#1A1A1A]">
                          <div className="w-2 h-2 rounded-full bg-[#FF5F56]"></div>
                          <div className="w-2 h-2 rounded-full bg-[#FFBD2E]"></div>
                          <div className="w-2 h-2 rounded-full bg-[#27C93F]"></div>
                        </div>

                        <SyntaxHighlighter
                          language="dart"
                          style={atomDark}
                          useInlineStyles={true} // English Comment: Ensure inline styles are active
                          customStyle={{
                            margin: 0,
                            padding: "1.25rem",
                            fontSize: "14px",
                            backgroundColor: "transparent",
                            overflow: "auto",
                            scrollbarWidth: "thin", // For Firefox
                            scrollbarColor: "#475569 transparent", // For Firefox
                          }}
                          // English Comment: Direct style injection for the pre tag (Chrome/Safari)
                          codeTagProps={{
                            style: {
                              display: "block",
                              overflowX: "auto",
                            },
                          }}
                        >
                          {param.code}
                        </SyntaxHighlighter>

                        <style jsx global>{`
                          pre::-webkit-scrollbar {
                            height: 5px !important;
                            width: 5px !important;
                            display: block !important;
                          }
                          pre::-webkit-scrollbar-track {
                            background: rgba(255, 255, 255, 0.05) !important;
                          }
                          pre::-webkit-scrollbar-thumb {
                            background: #475569 !important;
                            border-radius: 10px !important;
                          }
                          pre::-webkit-scrollbar-thumb:hover {
                            background: #3b82f6 !important;
                          }
                        `}</style>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomeScreen;
