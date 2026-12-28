import { useMemo, useState } from "react";
import { Activity, ArrowUpRight, Cloud, ExternalLink, Gauge, TrainFront } from "lucide-react";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";

const messages = ["WELCOME TO RAILWAY DESK", "ALL INDIA TRAIN NETWORK", "BOOK YOUR JOURNEY", "INDIAN RAILWAYS • PASSENGER SERVICES"];

export default function App() {
  const [message, setMessage] = useState(0);
  const [cloud, setCloud] = useState("Existing Railway Desk is available below");
  const current = useMemo(() => messages[message], [message]);
  const legacyUrl = "../railway-desk-legacy.html";

  return (
    <main className="min-h-screen bg-[#e7edf1] text-[#142f43]">
      <header className="border-b-4 border-orange-500 bg-gradient-to-r from-[#102d43] via-[#173c58] to-[#214c65] px-4 py-5 text-white md:px-8">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold tracking-[.22em] text-orange-300">भारतीय रेल · INDIAN RAILWAYS</div>
            <h1 className="mt-1 text-2xl font-extrabold tracking-tight md:text-4xl">Railway Control Desk</h1>
            <p className="mt-1 text-xs text-slate-300 md:text-sm">National network · Passenger operations</p>
          </div>
          <div className="hidden rounded-full border border-orange-200/40 p-3 text-orange-200 sm:block"><TrainFront size={34}/></div>
        </div>
      </header>

      <section className="mx-auto max-w-[1500px] px-3 py-4 md:px-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[.2em] text-orange-700">Split-flap information board</div>
            <p className="text-xs text-slate-500">Choose a station-board message.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {messages.map((item, i) => (
              <button key={item} onClick={() => setMessage(i)}
                className={"rounded-md border px-3 py-2 text-xs font-semibold transition " + (message === i ? "border-[#173c58] bg-[#173c58] text-white" : "border-slate-300 bg-white text-slate-700 hover:border-orange-400")}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        <TextFlippingBoard text={current} duration={1.2} className="max-w-[1100px] dark"/>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 shadow-sm">
          <div className="flex items-center gap-2"><Cloud size={15}/><span>{cloud}</span></div>
          <button onClick={() => setCloud("The embedded legacy operations interface is ready.")} className="font-semibold text-[#174a68] hover:text-orange-700">
            Check workspace <ArrowUpRight size={13} className="inline"/>
          </button>
        </div>

        <div className="mb-2 mt-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[.2em] text-orange-700">Operations workspace</div>
            <h2 className="text-lg font-bold">Passenger services & network management</h2>
          </div>
          <a href={legacyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#174a68] hover:text-orange-700">
            Open separately <ExternalLink size={13}/>
          </a>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-[0_8px_30px_rgba(16,45,67,.12)]">
          <iframe title="Railway Desk operations workspace" src={legacyUrl} className="h-[82vh] min-h-[720px] w-full border-0" loading="eager"/>
        </div>

        <footer className="flex items-center gap-2 py-4 text-[11px] text-slate-500">
          <Gauge size={13}/><span>Railway Desk demo interface · simulated operations, not an official booking service.</span>
          <span className="ml-auto hidden items-center gap-1 sm:flex"><Activity size={13}/> React + TypeScript + Tailwind CSS v4</span>
        </footer>
      </section>
    </main>
  );
}