import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Minus, Terminal, X } from "lucide-react";

import { skillGroups } from "@/components/sections/Skills";
import { experiences } from "@/components/sections/Experience";
import { education } from "@/components/sections/About";
import { projects } from "@/data/projects";

interface TerminalEntry {
  command: string;
  output: string[];
}

function getCommandOutput(command: string): string[] {
  switch (command.trim().toLowerCase()) {
    case "help":
      return [
        "Available commands:",
        "",
        "  whoami      Who is behind this portfolio?",
        "  skills      Explore my technical skills",
        "  projects    View my projects",
        "  experience  View my experience",
        "  education   View my education",
        "  contact     Find ways to reach me",
        "  clear       Clear the terminal",
        "",
        "Tip: Use ↑ and ↓ to browse command history.",
      ];

    case "whoami":
      return [
        "I'm Min Khant Kyaw 👋",
        "",
        "Software developer. Problem solver. Professional bug creator.",
        "I turn coffee ☕ into code and bugs into features.",
        "",
        "Currently building things, breaking things,",
        "and occasionally wondering why it worked yesterday.",
        "",
        "My philosophy: Think · Build · Improve",
      ];

    case "hi":
    case "hello":
    case "hey":
      return [
        "Hey there, fellow human! 👋",
        "",
        "01001000 01101001!",
        "",
        "Welcome to my little corner of the internet.",
        "No bugs were harmed in the making of this portfolio.",
        "Well... not intentionally. 😅",
        "",
        "Type 'help' to explore!",
      ];

    case "skills":
      return [
        "TECHNICAL SKILLS",
        "",
        ...skillGroups.flatMap((group) => [
          `▸ ${group.title}`,
          ...group.skills.map((skill) => `   • ${skill}`),
          "",
        ]),
      ];

    case "projects":
      return [
        "MY PROJECTS",
        "",
        ...projects.flatMap((project) => [
          `${project.number}. ${project.name}`,
          `   ${project.category}`,
          `   Role: ${project.role}`,
          "",
        ]),
        "Visit the Projects page for more details.",
      ];

    case "experience":
      return [
        "MY EXPERIENCE",
        "",
        ...experiences.flatMap((item) => [
          `▸ ${item.title}`,
          `  ${item.organization}`,
          ...(item.period ? [`  ${item.period}`] : []),
          "",
        ]),
      ];

    case "education":
      return [
        "EDUCATION",
        "",
        ...education.flatMap((item) => [
          item.university,
          item.degree,
          ...(item.focus ? [`Focus: ${item.focus}`] : []),
          `${item.location} | ${item.period}`,
          "",
        ]),
      ];

    case "contact":
      return [
        "LET'S CONNECT",
        "",
        "Email:    kminkhant2817@gmail.com",
        "GitHub:   https://github.com/Rowannnk",
        "LinkedIn: https://www.linkedin.com/in/min-khant-kyaw-3ba063348",
        "",
        "Feel free to reach out. I'd love to hear from you!",
      ];

    default:
      return [
        `Command not found: ${command}`,
        "Type 'help' to see the available commands.",
      ];
  }
}

function PortfolioTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // Scroll only the terminal output, never the main webpage.
  useEffect(() => {
    const output = outputRef.current;

    if (output) {
      output.scrollTo({
        top: output.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [entries]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const command = input.trim();
    if (!command) return;

    setCommandHistory((previous) => [...previous, command]);
    setHistoryIndex(-1);
    setInput("");

    if (command.toLowerCase() === "clear") {
      setEntries([]);
      return;
    }

    setEntries((previous) => [
      ...previous,
      { command, output: getCommandOutput(command) },
    ]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (commandHistory.length === 0) return;

      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(nextIndex);
      setInput(commandHistory[nextIndex]);
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) return;

      const nextIndex = historyIndex + 1;

      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    }
  }

  return (
    <div className="fixed bottom-4 right-3 z-[100] max-w-[calc(100vw-1.5rem)] sm:bottom-7 sm:right-7">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open portfolio terminal"
          className="flex h-12 items-center gap-2 whitespace-nowrap border-2 border-[#111827] bg-[#FFD600] px-4 text-[#111827] shadow-[4px_4px_0px_#111827] transition-all hover:-translate-y-1 hover:shadow-[5px_5px_0px_#111827] sm:h-14 sm:gap-3 sm:px-5"
        >
          <Terminal size={21} />
          <span className="font-mono text-xs font-bold sm:text-sm">
            Ask my terminal
          </span>
        </button>
      ) : (
        <section
          aria-label="Interactive portfolio terminal"
          className="flex h-[min(560px,calc(100dvh-5rem))] w-[min(420px,calc(100vw-1.5rem))] min-w-0 flex-col overflow-hidden border-2 border-[#111827] bg-[#111827] shadow-[4px_4px_0px_#FFD600] sm:h-[min(600px,calc(100dvh-6rem))] sm:shadow-[6px_6px_0px_#FFD600]"
        >
          {/* Terminal header */}
          <header className="flex shrink-0 items-center justify-between gap-2 border-b border-gray-700 bg-[#1F2937] px-3 py-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              <Terminal
                size={17}
                className="shrink-0 text-[#FFD600]"
              />

              <span className="truncate font-mono text-[11px] font-bold text-white sm:text-xs">
                min-khant@portfolio
              </span>

              <span
                aria-label="Online"
                className="h-2 w-2 shrink-0 rounded-full bg-[#22C55E]"
              />
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Minimize terminal"
                className="p-2 text-gray-300 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Minus size={17} />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close terminal"
                className="p-2 text-gray-300 transition-colors hover:bg-red-500 hover:text-white"
              >
                <X size={17} />
              </button>
            </div>
          </header>

          {/* Terminal output */}
          <div
            ref={outputRef}
            className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4 font-mono text-[11px] leading-6 text-gray-300 sm:px-4 sm:text-[13px]"
            aria-live="polite"
            onWheel={(event) => event.stopPropagation()}
            onTouchMove={(event) => event.stopPropagation()}
          >
            <p className="text-[#FFD600]">
              Welcome to my lovely terminal!
            </p>

            <p className="mt-1">
              Explore my background, skills, and projects.
            </p>

            <p className="mt-2">
              Type{" "}
              <span className="font-bold text-white">help</span>{" "}
              to get started.
            </p>

            {entries.map((entry, index) => (
              <div
                key={`${entry.command}-${index}`}
                className="mt-5"
              >
                <p className="break-all text-[#FFD600]">
                  <span className="text-[#22C55E]">
                    visitor@portfolio
                  </span>
                  <span className="text-gray-400">:~$ </span>
                  {entry.command}
                </p>

                <div className="mt-2 whitespace-pre-wrap break-words">
                  {entry.output.map((line, lineIndex) => (
                    <p
                      key={`${index}-${lineIndex}`}
                      className={
                        line.startsWith("▸") ||
                        line === "TECHNICAL SKILLS" ||
                        line === "MY PROJECTS" ||
                        line === "MY EXPERIENCE" ||
                        line === "EDUCATION" ||
                        line === "LET'S CONNECT"
                          ? "font-bold text-[#FFD600]"
                          : "text-gray-300"
                      }
                    >
                      {line || "\u00A0"}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Command input */}
          <form
            onSubmit={handleSubmit}
            className="flex shrink-0 items-center gap-2 border-t border-gray-700 bg-[#1F2937] px-3 py-3 sm:px-4"
          >
            <span className="shrink-0 font-mono text-xs font-bold text-[#22C55E]">
              $
            </span>

            <input
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Enter a terminal command"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="Type a command..."
              className="min-h-8 min-w-0 flex-1 bg-transparent font-mono text-xs text-white outline-none placeholder:text-gray-500 sm:text-[13px]"
            />

            <span className="hidden shrink-0 font-mono text-[10px] text-gray-500 sm:inline">
              ENTER ↵
            </span>
          </form>
        </section>
      )}
    </div>
  );
}

export default PortfolioTerminal;
