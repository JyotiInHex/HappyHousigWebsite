import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Eyebrow, NextStop } from "../components";
import { getPropGPTResponse } from "../services/propgpt";
import type { Property } from "../types/property";

type ChatMessage = {
  id: number;
  role: "assistant" | "user";
  content: string;
  matches?: Property[];
  criteria?: string[];
};

const suggestions = [
  "Find a 3-bedroom home under ₹5 crore",
  "Show me homes in Khanapara",
  "I want a quiet home with a garden",
  "Compare riverside and hillside living",
];

export default function PropGPT() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello. I'm PropGPT, your housing discovery assistant. Tell me what matters in your next home — location, space, budget or the feeling you're looking for. I'll search the current Happy Housing collection.",
    },
  ]);

  function sendMessage(value: string) {
    const prompt = value.trim();
    if (!prompt) return;

    const response = getPropGPTResponse(prompt);
    const timestamp = Date.now();
    setMessages((current) => [
      ...current,
      { id: timestamp, role: "user", content: prompt },
      {
        id: timestamp + 1,
        role: "assistant",
        content: response.answer,
        matches: response.matches,
        criteria: response.criteria,
      },
    ]);
    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  return (
    <div>
      <section className="pt-40 md:pt-48 pb-16 px-6 md:px-14 max-w-6xl mx-auto">
        <Eyebrow>PropGPT · Your housing assistant</Eyebrow>
        <h1 className="font-serif font-light text-6xl md:text-8xl leading-[.95]">
          A better way <em className="text-clay">to find home.</em>
        </h1>
        <p className="mt-8 max-w-2xl text-ink/60 font-light leading-loose">
          Describe the home you have in mind. Explore matching residences, understand the details and take the next step on your terms.
        </p>
      </section>

      <section className="px-4 md:px-14 pb-28">
        <div className="max-w-5xl mx-auto border border-ink/15 bg-[#f5f1eb]">
          <div className="flex items-center justify-between gap-4 px-5 md:px-8 py-5 border-b border-ink/15">
            <div>
              <p className="text-[10px] tracking-[.3em] uppercase text-clay">Happy Housing intelligence</p>
              <h2 className="font-serif text-2xl md:text-3xl font-light mt-1">PropGPT conversation</h2>
            </div>
            <span className="text-[9px] tracking-[.2em] uppercase border border-ink/20 px-3 py-2 text-ink/55">Preview mode</span>
          </div>

          <div className="min-h-[360px] max-h-[620px] overflow-y-auto px-4 md:px-8 py-7 space-y-7" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={message.role === "user" ? "max-w-[88%] md:max-w-[75%] bg-ink text-bone px-5 py-4" : "w-full max-w-[92%] md:max-w-[85%]"}>
                  <p className={message.role === "user" ? "text-[9px] tracking-[.25em] uppercase text-bone/55 mb-2" : "text-[9px] tracking-[.25em] uppercase text-clay mb-2"}>{message.role === "user" ? "You" : "PropGPT"}</p>
                  <p className={message.role === "user" ? "font-light leading-relaxed" : "text-ink/75 font-light leading-loose"}>{message.content}</p>

                  {message.criteria && message.criteria.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {message.criteria.map((criterion) => <span key={criterion} className="border border-ink/15 px-3 py-1 text-[9px] tracking-wide text-ink/60">{criterion}</span>)}
                    </div>
                  )}

                  {message.matches && message.matches.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-4 mt-5">
                      {message.matches.map((property) => (
                        <article key={property.slug} className="border border-ink/15 bg-bone">
                          <Link to={`/portfolio/${property.slug}`} className="block aspect-[16/9] overflow-hidden">
                            <img src={property.img} alt={property.name} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" style={{ objectPosition: property.focal }} />
                          </Link>
                          <div className="p-4">
                            <p className="text-[9px] tracking-[.2em] uppercase text-clay">{property.area} · {property.kind}</p>
                            <div className="flex items-start justify-between gap-2 mt-2">
                              <Link to={`/portfolio/${property.slug}`} className="font-serif text-2xl font-light leading-tight hover:text-clay">{property.name}</Link>
                              <span className="font-serif text-lg whitespace-nowrap">{property.price}</span>
                            </div>
                            <p className="text-xs text-ink/55 mt-2">{property.beds} beds · {property.baths} baths · {property.sqft} sq ft</p>
                            <Link to={`/portfolio/${property.slug}`} className="inline-block mt-4 text-[9px] tracking-[.2em] uppercase underline underline-offset-4">View residence ↗</Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {messages.length === 1 && (
            <div className="px-4 md:px-8 pb-6">
              <p className="text-[9px] tracking-[.25em] uppercase text-ink/40 mb-3">Try asking</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => sendMessage(suggestion)} className="border border-ink/20 px-3 py-2 text-left text-xs text-ink/65 hover:bg-ink hover:text-bone transition-colors">
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="border-t border-ink/15 p-4 md:p-6 flex items-end gap-3 bg-bone">
            <label className="flex-1">
              <span className="sr-only">Ask PropGPT about a home</span>
              <textarea
                rows={2}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage(input);
                  }
                }}
                placeholder="Tell me what your next home should feel like…"
                className="w-full resize-none bg-transparent outline-none border-b border-ink/30 py-3 text-sm placeholder:text-ink/35 focus:border-ink"
              />
            </label>
            <button type="submit" disabled={!input.trim()} className="bg-ink text-bone px-5 py-4 text-[9px] tracking-[.25em] uppercase disabled:opacity-35 disabled:cursor-not-allowed hover:bg-clay transition-colors">
              Send ↗
            </button>
          </form>
          <p className="px-4 md:px-6 py-3 text-[9px] leading-relaxed text-ink/40 bg-bone/70 border-t border-ink/10">
            Prototype notice: replies are generated locally from the sample property catalogue. This is not a live AI model, and no message is sent to a server.
          </p>
        </div>
      </section>

      <NextStop to="/portfolio" eyebrow="Continue exploring" title="The Portfolio" img="/img/khanapara.webp" blurb="Browse every considered residence in the collection." />
    </div>
  );
}
