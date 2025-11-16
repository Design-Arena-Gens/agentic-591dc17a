'use client';

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { GardenAgent, type AgentExchange } from "@/lib/gardenAgent";

type Summary = ReturnType<GardenAgent["generateSummary"]>;

const stageLabels: Record<string, string> = {
  style: "Style Identity",
  plants: "Plant Preferences",
  usage: "Lifestyle & Flow",
  feelings: "Atmosphere",
  wrap: "Signature Blueprint"
};

const stageOrder: Array<keyof typeof stageLabels> = ["style", "plants", "usage", "feelings", "wrap"];

const StageProgress = ({
  activeStage,
  completed
}: {
  activeStage: keyof typeof stageLabels;
  completed: boolean;
}) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-center justify-between">
      <p className="text-xs uppercase tracking-[0.25em] text-forest-600">Discovery Arc</p>
      <p className="text-xs text-forest-500">
        {completed ? "Blueprint ready" : stageLabels[activeStage]}
      </p>
    </div>
    <div className="flex gap-2">
      {stageOrder.map((stage) => (
        <div
          key={stage}
          className={clsx(
            "h-2 flex-1 rounded-full transition-all duration-500",
            completed || stageOrder.indexOf(stage) < stageOrder.indexOf(activeStage)
              ? "bg-forest-500"
              : stage === activeStage
              ? "bg-forest-400"
              : "bg-forest-200"
          )}
        />
      ))}
    </div>
  </div>
);

const SummaryPanel = ({ summary }: { summary: Summary }) => (
  <motion.section
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, ease: "easeOut" }}
    className="rounded-3xl bg-white/80 p-8 shadow-xl shadow-forest-900/5 ring-1 ring-forest-900/5 backdrop-blur"
  >
    <h2 className="font-display text-3xl text-forest-800">Garden Character Blueprint</h2>
    <p className="mt-2 text-sm text-forest-600">
      A distilled snapshot of what will make this garden unmistakably yours.
    </p>
    <div className="mt-6 grid gap-6 md:grid-cols-2">
      {summary.styles.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-500">
            Stylistic Gravity
          </h3>
          <p className="mt-2 text-base text-forest-800">
            {summary.styles.join(" • ")}
          </p>
        </div>
      )}
      {summary.plants.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-500">
            Living Palette
          </h3>
          <p className="mt-2 text-base text-forest-800">
            {summary.plants.join(" • ")}
          </p>
        </div>
      )}
      {summary.usage.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-500">
            Spatial Cadence
          </h3>
          <p className="mt-2 text-base text-forest-800">
            {summary.usage.join(" • ")}
          </p>
        </div>
      )}
      {summary.feelings.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-500">
            Emotional Tempo
          </h3>
          <p className="mt-2 text-base text-forest-800">
            {summary.feelings.join(" • ")}
          </p>
        </div>
      )}
    </div>

    <div className="mt-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-forest-200/80 bg-forest-50/60 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-500">
          Maintenance Rhythm
        </h3>
        <p className="mt-2 text-sm text-forest-700">{summary.maintenance}</p>
      </div>
      <div className="rounded-2xl border border-forest-200/80 bg-forest-50/60 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-forest-500">
          Light Preference
        </h3>
        <p className="mt-2 text-sm text-forest-700">{summary.sunlight}</p>
      </div>
    </div>

    {summary.sensory.length > 0 && (
      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-500">
          Sensory Anchors
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {summary.sensory.map((sense) => (
            <span
              key={sense}
              className="rounded-full bg-forest-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-forest-700"
            >
              {sense}
            </span>
          ))}
        </div>
      </div>
    )}

    {summary.notes.length > 0 && (
      <div className="mt-8">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-forest-500">
          Agent Notes
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-forest-700">
          {summary.notes.map((note, idx) => (
            <li key={idx} className="rounded-xl bg-forest-100/70 px-4 py-3">
              {note}
            </li>
          ))}
        </ul>
      </div>
    )}
  </motion.section>
);

const ConversationStream = ({ exchanges }: { exchanges: AgentExchange[] }) => (
  <ul className="space-y-6">
    {exchanges.map(({ question, answer, timestamp }) => (
      <motion.li
        key={`${question.id}-${timestamp}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex flex-col gap-3"
      >
        <div className="max-w-[85%] self-start rounded-3xl bg-white p-4 shadow-md shadow-forest-900/5 ring-1 ring-forest-100">
          <p className="text-xs uppercase tracking-[0.3em] text-forest-500">Garden Agent</p>
          <p className="mt-2 text-sm text-forest-800">{question.prompt}</p>
        </div>
        <div className="max-w-[80%] self-end rounded-3xl bg-forest-600 p-4 text-forest-50 shadow-md shadow-forest-900/10">
          <p className="text-xs uppercase tracking-[0.3em] text-forest-200">You</p>
          <p className="mt-2 text-sm leading-relaxed">{answer}</p>
        </div>
      </motion.li>
    ))}
  </ul>
);

export default function Page() {
  const [agent] = useState(() => new GardenAgent());
  const [activeQuestion, setActiveQuestion] = useState(agent.currentQuestion);
  const [conversation, setConversation] = useState<AgentExchange[]>([]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    setActiveQuestion(agent.currentQuestion);
  }, [agent]);

  const handleSubmit = async () => {
    if (!input.trim() || !activeQuestion || isThinking) return;
    setIsThinking(true);

    await new Promise((resolve) => setTimeout(resolve, 450));
    agent.answer(input);
    setConversation([...agent.history]);
    setActiveQuestion(agent.currentQuestion);

    if (agent.isComplete) {
      setSummary(agent.generateSummary());
    }

    setInput("");
    setIsThinking(false);
  };

  const reset = () => {
    agent.reset();
    setConversation([]);
    setActiveQuestion(agent.currentQuestion);
    setSummary(null);
    setInput("");
  };

  const activeStage = summary ? "wrap" : agent.activeStage;

  return (
    <main className="min-h-screen bg-gradient-to-br from-forest-100 via-forest-50 to-white p-6 md:p-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row">
        <section className="md:w-7/12">
          <div className="gradient-border rounded-[1.5rem] bg-white/70 p-8 shadow-xl shadow-forest-900/10 backdrop-blur">
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-forest-500">Agentic Discovery</p>
                <h1 className="mt-3 font-display text-4xl text-forest-900 md:text-5xl">
                  Sculpt your signature garden narrative.
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-forest-700">
                  A conversational design agent learns your aesthetic instincts, plant
                  affinities, lifestyle rhythms, and emotional cues—then distills them into a ready-to-build brief.
                </p>
              </div>
              <StageProgress activeStage={activeStage} completed={Boolean(summary)} />
              <div className="relative h-[430px] overflow-y-auto pr-3">
                <ConversationStream exchanges={conversation} />
                {!summary && activeQuestion && (
                  <motion.div
                    key={activeQuestion.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6 max-w-[85%] self-start rounded-3xl bg-white p-5 shadow-md shadow-forest-900/5 ring-1 ring-forest-100"
                  >
                    <p className="text-xs uppercase tracking-[0.3em] text-forest-500">Garden Agent</p>
                    <p className="mt-2 text-sm text-forest-800">{activeQuestion.prompt}</p>
                    {activeQuestion.hint && (
                      <p className="mt-3 text-xs text-forest-500">{activeQuestion.hint}</p>
                    )}
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-[1.5rem] bg-white/80 p-6 shadow-lg shadow-forest-900/10 backdrop-blur">
            {summary ? (
              <div className="flex flex-col gap-4 text-sm text-forest-700">
                <p>
                  Your blueprint is ready. Download-ready outputs can be prepared once you're satisfied.
                </p>
                <button
                  onClick={reset}
                  className="inline-flex w-fit items-center justify-center rounded-full bg-forest-600 px-6 py-2 text-sm font-medium text-forest-50 transition hover:bg-forest-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600"
                >
                  Start a new exploration
                </button>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  void handleSubmit();
                }}
                className="flex flex-col gap-3"
              >
                <label htmlFor="response" className="text-xs uppercase tracking-[0.3em] text-forest-500">
                  Your Response
                </label>
                <textarea
                  id="response"
                  name="response"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Describe what you imagine..."
                  rows={isThinking ? 2 : 3}
                  className="rounded-2xl border border-forest-200 bg-white/70 px-4 py-3 text-sm text-forest-800 shadow-sm placeholder:text-forest-400 focus:border-forest-500 focus:outline-none focus:ring-2 focus:ring-forest-300/60"
                />
                <div className="flex items-center justify-between">
                  <p className="text-xs text-forest-500">
                    The agent adapts every prompt based on what you share.
                  </p>
                  <button
                    type="submit"
                    disabled={isThinking || !input.trim()}
                    className={clsx(
                      "inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-600",
                      isThinking || !input.trim()
                        ? "cursor-not-allowed bg-forest-200 text-forest-500"
                        : "bg-forest-600 text-forest-50 hover:bg-forest-700"
                    )}
                  >
                    {isThinking ? (
                      <span className="flex items-center gap-2">
                        <span className="h-2 w-2 animate-pulse rounded-full bg-forest-300" />
                        <span className="h-2 w-2 animate-pulse rounded-full bg-forest-100" />
                        <span className="h-2 w-2 animate-pulse rounded-full bg-forest-400" />
                        Thinking
                      </span>
                    ) : (
                      "Send"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        <aside className="md:w-5/12">
          <AnimatePresence mode="wait">
            {summary ? (
              <SummaryPanel key="summary" summary={summary} />
            ) : (
              <motion.section
                key="primer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="rounded-3xl bg-white/70 p-8 shadow-xl shadow-forest-900/5 ring-1 ring-forest-900/5 backdrop-blur"
              >
                <h2 className="font-display text-2xl text-forest-800">How the agent works</h2>
                <ul className="mt-5 space-y-4 text-sm text-forest-700">
                  <li>
                    Interprets your language to triangulate garden style and atmospheric direction.
                  </li>
                  <li>
                    Maps plant palettes, spatial rituals, and sensory cues that reinforce your goals.
                  </li>
                  <li>
                    Translates insights into a succinct garden design brief ready for concept sketching.
                  </li>
                </ul>
                <div className="mt-6 rounded-2xl border border-forest-200 bg-forest-50/70 p-4 text-xs text-forest-600">
                  Tip: richer storytelling unlocks deeper personalization—describe scenes, textures, and rituals.
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </aside>
      </div>
    </main>
  );
}
