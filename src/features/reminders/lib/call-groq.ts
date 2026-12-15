import { GROQ_CHAT_URL } from "@/config/notifications";
import type { ReminderContext } from "../types";
import { getGroqApiKey } from "./groq-key-storage";
import { buildGroqUserPrompt, GROQ_SYSTEM_PROMPT } from "./groq-prompt";

// Groq's free tier allows 8K tokens per minute for gpt-oss, counting the prompt (~1K) and this limit,
// so asking for more makes Groq refuse the whole request. A week of Bangla messages fits in about 4K.
const MAX_COMPLETION_TOKENS = 6000;

const GROQ_TIMEOUT_MS = 90 * 1000;

/** Asks Groq for the notification texts and returns the parsed JSON. Throws a short English reason on failure. */
export async function callGroq(model: string, context: ReminderContext | null, dates: string[]): Promise<unknown> {
  const apiKey = await getGroqApiKey();
  if (!apiKey) throw new Error("No Groq API key saved");

  // Without a timeout a stuck request would hold up every later refresh.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), GROQ_TIMEOUT_MS);

  try {
    const response = await fetch(GROQ_CHAT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildRequestBody(model, context, dates)),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Groq returned ${response.status}: ${errorText.slice(0, 200)}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content !== "string") throw new Error("Groq sent no message content");

    return JSON.parse(content);
  } catch (error) {
    if (controller.signal.aborted) throw new Error(`Groq took longer than ${GROQ_TIMEOUT_MS / 1000}s`);
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function buildRequestBody(model: string, context: ReminderContext | null, dates: string[]) {
  const body: Record<string, unknown> = {
    model,
    messages: [
      { role: "system", content: GROQ_SYSTEM_PROMPT },
      { role: "user", content: buildGroqUserPrompt(context, dates) },
    ],
    response_format: { type: "json_object" },
    temperature: 0.9,
    max_completion_tokens: MAX_COMPLETION_TOKENS,
  };

  // gpt-oss models think before answering; short thinking leaves the token budget for the messages.
  // Other models don't know this option, so it is only sent to gpt-oss.
  if (model.includes("gpt-oss")) body.reasoning_effort = "low";

  return body;
}
