import { GROQ_CHAT_URL } from "@/config/notifications";
import type { ReminderContext } from "../types";
import { getGroqApiKey } from "./groq-key-storage";
import { buildGroqUserPrompt, GROQ_SYSTEM_PROMPT } from "./groq-prompt";

// Bangla needs many tokens per word, and reasoning models also spend tokens thinking first.
const MAX_COMPLETION_TOKENS = 8000;

/** Asks Groq for the notification texts and returns the parsed JSON. Throws a short English reason on failure. */
export async function callGroq(model: string, context: ReminderContext | null, dates: string[]): Promise<unknown> {
  const apiKey = await getGroqApiKey();
  if (!apiKey) throw new Error("No Groq API key saved");

  const response = await fetch(GROQ_CHAT_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: GROQ_SYSTEM_PROMPT },
        { role: "user", content: buildGroqUserPrompt(context, dates) },
      ],
      response_format: { type: "json_object" },
      temperature: 0.9,
      max_completion_tokens: MAX_COMPLETION_TOKENS,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Groq returned ${response.status}: ${errorText.slice(0, 200)}`);
  }

  const data = await response.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("Groq sent no message content");

  return JSON.parse(content);
}
