import {
  Braces,
  Check,
  Code2,
  Command,
  Database,
  FileCode2,
  Folder,
  GitBranch,
  Layers3,
  Terminal,
} from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const files = [
  { name: "my-journey.ts", icon: FileCode2, active: true },
  { name: "creativity.ts", icon: FileCode2, active: false },
  { name: "ideas.ts", icon: FileCode2, active: false },
  { name: "README.md", icon: FileCode2, active: false },
];

function CodeLine({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-7 items-center gap-2 font-mono text-[9px] sm:gap-5 sm:text-xs">
      <span className="w-5 shrink-0 text-right text-slate-600">{number}</span>
      <span className="whitespace-pre">{children}</span>
    </div>
  );
}

function DeveloperWorkspace() {
  const workspaceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = workspaceRef.current;

    if (!element) return;

    const ctx = gsap.context(() => {
      gsap.set(element, {
        transformPerspective: 1200,
        transformOrigin: "center center",
      });

      const timeline = gsap.timeline({
        repeat: -1,
        yoyo: true,
        defaults: { ease: "sine.inOut" },
      });

      timeline.to(element, {
        y: -22,
        rotateX: 5,
        rotateY: -5,
        rotateZ: 1,
        scale: 1.025,
        duration: 2.5,
      });
    }, element);
    gsap.to(element, {
      opacity: 0,
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={workspaceRef}
      className="relative mx-auto flex w-full max-w-[650px] items-center justify-center px-1 py-10 sm:px-5 sm:py-12"
    >
      {" "}
      <div className="absolute left-[18%] top-[15%] h-64 w-64 rounded-full bg-blue-400/20 blur-[90px]" />
      <div className="relative z-10 w-full -rotate-2 transition-transform duration-500 hover:rotate-0">
        <div className="overflow-hidden rounded-xl border-2 border-[#111827] bg-white shadow-[10px_10px_0px_#111827]">
          <div className="flex h-12 items-center justify-between border-b-2 border-[#111827] bg-[#F4F6FA] px-4">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-[#111827] bg-[#F87171]" />
              <span className="h-3 w-3 rounded-full border border-[#111827] bg-[#FBBF24]" />
              <span className="h-3 w-3 rounded-full border border-[#111827] bg-[#34D399]" />
            </div>

            <div className="flex items-center gap-2 rounded-md border border-gray-300 bg-white px-3 py-1">
              <Code2 size={12} />
              <span className="font-mono text-[10px] text-gray-600">
                developer-studio
              </span>
            </div>

            <Command size={16} className="text-gray-500" />
          </div>

          <div className="grid grid-cols-[112px_1fr] sm:grid-cols-[145px_1fr]">
            {" "}
            <aside className="min-w-0 border-r-2 border-[#111827] bg-[#F4F6FA] px-2 py-5 sm:px-3">
              <p className="mb-5 font-mono text-[9px] font-bold tracking-[0.18em] text-gray-400">
                EXPLORER
              </p>
              <div className="mb-3 flex items-center gap-2 text-[11px] font-bold">
                <Folder size={13} className="text-blue-600" />
                src
              </div>
              <div className="space-y-1">
                {files.map((file) => {
                  const Icon = file.icon;

                  return (
                    <div
                      key={file.name}
                      className={`flex items-center gap-2 rounded px-2 py-2 text-[10px] ${
                        file.active
                          ? "border border-blue-200 bg-blue-100 font-bold text-blue-700"
                          : "text-gray-500"
                      }`}
                    >
                      <Icon size={12} />
                      <span className="truncate">{file.name}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-8 border-t border-gray-200 pt-4">
                <p className="font-mono text-[9px] text-gray-400">PROJECT</p>
                <p className="mt-2 text-[10px] font-semibold">portfolio/</p>
              </div>
            </aside>
            <div className="min-w-0 bg-[#0B1220]">
              <div className="flex h-10 items-center justify-between border-b border-white/10 bg-[#111827] px-3">
                <div className="flex items-center gap-2 border-b-2 border-blue-500 py-2 text-[10px] text-white">
                  <Braces size={12} className="text-blue-400" />
                  my-journey.ts
                </div>
                <span className="font-mono text-[9px] text-slate-500">TS</span>
              </div>

              <div className="overflow-hidden px-3 py-5 sm:px-5 sm:py-6">
                <CodeLine number="01">
                  <span className="text-purple-400">import</span>
                  <span className="text-blue-300"> ideas </span>
                  <span className="text-purple-400">from</span>
                  <span className="text-emerald-300"> "my-brain"</span>
                </CodeLine>

                <CodeLine number="02">
                  <span className="text-slate-500">
                    // Build something meaningful.
                  </span>
                </CodeLine>

                <div className="overflow-hidden px-3 py-5 sm:px-5 sm:py-6">
                  <CodeLine number="01">
                    <span className="text-purple-400">const</span>
                    <span className="text-blue-300"> myJourney</span>
                    <span className="text-slate-300"> = {"{"}</span>
                  </CodeLine>

                  <CodeLine number="02">
                    <span className="text-blue-300"> passion</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-emerald-300">"Building ideas"</span>
                    <span className="text-slate-300">,</span>
                  </CodeLine>

                  <CodeLine number="03">
                    <span className="text-blue-300"> creativity</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-emerald-300">
                      "Designing experiences"
                    </span>
                    <span className="text-slate-300">,</span>
                  </CodeLine>

                  <CodeLine number="04">
                    <span className="text-blue-300"> mindset</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-emerald-300">"Always learning"</span>
                    <span className="text-slate-300">,</span>
                  </CodeLine>

                  <CodeLine number="05">
                    <span className="text-blue-300"> goal</span>
                    <span className="text-slate-300">: </span>
                    <span className="text-emerald-300">"Making an impact"</span>
                  </CodeLine>

                  <CodeLine number="06">
                    <span className="text-slate-300">{"};"}</span>
                  </CodeLine>

                  <CodeLine number="07">
                    <span className="text-purple-400">while</span>
                    <span className="text-slate-300"> (</span>
                    <span className="text-blue-300">dreams</span>
                    <span className="text-slate-300">) {"{"}</span>
                  </CodeLine>

                  <CodeLine number="08">
                    <span className="text-blue-300"> create</span>
                    <span className="text-slate-300">(); </span>
                    <span className="text-blue-300">learn</span>
                    <span className="text-slate-300">(); </span>
                    <span className="text-blue-300">repeat</span>
                    <span className="text-slate-300">();</span>
                  </CodeLine>

                  <CodeLine number="09">
                    <span className="text-slate-300">{"}"}</span>
                  </CodeLine>
                </div>

                <CodeLine number="10">
                  <span className="text-slate-300"> );</span>
                </CodeLine>

                <CodeLine number="11">
                  <span className="text-slate-300">{"};"}</span>
                </CodeLine>
              </div>
              <div className="border-t border-white/10 bg-[#080E19] px-4 py-3">
                <div className="mb-3 flex items-center gap-2">
                  <Terminal size={12} className="text-blue-400" />
                  <span className="font-mono text-[9px] font-bold tracking-widest text-slate-400">
                    TERMINAL
                  </span>
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                  <span className="text-emerald-400">$</span>
                  <span className="text-slate-300">npm run build</span>
                  <span className="ml-auto flex items-center gap-1 text-emerald-400">
                    <Check size={11} />
                    success
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex h-8 items-center justify-between bg-[#2563EB] px-3 text-white">
            <div className="flex items-center gap-3 font-mono text-[9px]">
              <GitBranch size={11} />
              <span>main</span>
              <span>UTF-8</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[9px]">
              <Database size={11} />
              <span>READY TO BUILD</span>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -right-1 top-5 z-20 flex -rotate-3 items-center gap-2 border-2 border-[#111827] bg-white px-3 py-2 shadow-[4px_4px_0px_#111827] sm:right-0">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="font-mono text-[9px] font-bold tracking-wider">
          AVAILABLE FOR WORK
        </span>
      </div>
      <div className="absolute -bottom-1 -left-1 z-20 flex rotate-2 items-center gap-2 border-2 border-[#111827] bg-[#DBEAFE] px-3 py-2 shadow-[4px_4px_0px_#111827] sm:left-0">
        <Layers3 size={13} className="text-blue-700" />
        <span className="font-mono text-[10px] font-bold text-blue-900">
          DESIGN · DEVELOP · DEPLOY
        </span>
      </div>
    </div>
  );
}

export default DeveloperWorkspace;
