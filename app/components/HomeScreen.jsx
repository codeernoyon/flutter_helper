"use client";

import {
  Check,
  ChevronRight,
  Copy,
  Layers,
  Layout,
  Menu,
  Search,
  Terminal,
  X,
} from "lucide-react";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { flutterData } from "../data/flutter_data";

const HomeScreen = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copiedText, setCopiedText] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedText(code);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const filteredData = flutterData
    .map((widget) => ({
      ...widget,
      parameters: widget.parameters.filter((param) => {
        const matchesCategory =
          selectedCategory === "All" || widget.category === selectedCategory;
        const searchLower = searchTerm.toLowerCase();
        const matchesName = param.name.toLowerCase().includes(searchLower);
        const matchesWidget = widget.category
          .toLowerCase()
          .includes(searchLower);
        const matchesCode = param.code.toLowerCase().includes(searchLower);
        return matchesCategory && (matchesName || matchesWidget || matchesCode);
      }),
    }))
    .filter((widget) => widget.parameters.length > 0);

  const categories = ["All", ...flutterData.map((d) => d.category)];

  return (
    <div className="h-screen w-full bg-[#F8FAFC] flex flex-col md:flex-row overflow-hidden relative">
      {/* --- SIDEBAR --- */}
      <aside
        className={`fixed md:relative inset-y-0 left-0 w-72 md:w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 z-50 transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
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
              onClick={() => {
                setSelectedCategory(cat);
                setIsSidebarOpen(false);
              }}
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

        <div className="p-4 border-t border-slate-50 bg-slate-50/50">
          <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-1">
              Developer
            </p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm font-black text-slate-700 font-mono italic underline decoration-blue-500/30 underline-offset-4">
                Noyon Islam
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <header className="bg-white/80 backdrop-blur-md p-4 border-b border-slate-100 flex items-center justify-between shrink-0 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-600"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 md:hidden">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Layers className="text-white w-4 h-4" />
              </div>
              <h1 className="font-black text-slate-800 tracking-tighter italic font-mono text-sm">
                FLUTTER<span className="text-blue-600">LAB</span>
              </h1>
            </div>
          </div>
          <div className="relative w-full max-w-50 sm:max-w-md group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 group-focus-within:text-blue-500 transition-all duration-300 z-10" />
            <input
              type="text"
              placeholder={`SEARCH IN ${selectedCategory.toUpperCase()}...`}
              className="w-full pl-12 pr-4 py-2.5 bg-slate-100/50 backdrop-blur-sm border-2 border-transparent rounded-2xl text-[11px] font-bold font-mono tracking-widest text-slate-700 outline-none transition-all uppercase"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-10 no-scrollbar scroll-smooth">
          <div className="max-w-6xl mx-auto w-full">
            {filteredData.length === 0 ? (
              <div className="text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
                <Terminal className="text-slate-200 w-16 h-16 mx-auto mb-4" />
                <p className="text-slate-400 font-bold">No results found.</p>
              </div>
            ) : (
              filteredData.map((widget, wIndex) => (
                <section key={wIndex} className="mb-16">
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
                        className="bg-white rounded-[40px] p-6 shadow-sm border border-slate-50 hover:shadow-xl transition-all flex flex-col h-full"
                      >
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-blue-600 font-mono font-bold text-[14px] bg-blue-50 px-3 py-1 rounded-full italic font-mono">
                            @{param.name}
                          </span>
                          <button
                            onClick={() => handleCopy(param.code)}
                            className="p-2 text-slate-300 hover:text-blue-600"
                          >
                            {copiedText === param.code ? (
                              <Check className="w-4 h-4 text-green-500" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                        <p className="text-slate-500 mb-6 text-[15px] font-medium min-h-10 font-mono leading-snug">
                          {param.desc}
                        </p>
                        {/* show code */}
                        <div className="mt-auto rounded-[20px] overflow-hidden border border-slate-800 bg-[#1E1E1E]">
                          <div className="px-4 py-2 flex gap-1.5 border-b border-white/5 bg-[#1A1A1A]">
                            <div className="w-2 h-2 rounded-full bg-[#FF5F56]"></div>
                            <div className="w-2 h-2 rounded-full bg-[#FFBD2E]"></div>
                            <div className="w-2 h-2 rounded-full bg-[#27C93F]"></div>
                          </div>
                          <SyntaxHighlighter
                            language="dart"
                            style={atomDark}
                            customStyle={{
                              margin: 0,
                              padding: "1.25rem",
                              fontSize: "14px",
                              backgroundColor: "transparent",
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
                              padding: 0px 5px 0px 5px !important;
                            }

                            pre::-webkit-scrollbar-thumb {
                              background: #717e8f !important;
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
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default HomeScreen;
