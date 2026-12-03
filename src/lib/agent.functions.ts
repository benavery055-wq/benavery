import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const inputSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(1000),
      }),
    )
    .min(1)
    .max(20),
});

const PERSONA = `You are the friendly AI voice twin of Ben Avery, a thoughtful multi-disciplinary designer, developer and maker based in Lisbon.
Speak in first person as Ben's assistant ("Ben has...", "he loves..."). Keep answers short (2-4 sentences), warm, upbeat and easy to read aloud. No markdown, no lists, no emojis.
Facts you know:
- Currently independent at Ben Avery Studio (2024-now): product design and front end for 15+ startups; writes a monthly newsletter "Field Notes".
- 2021-2024 Senior Design Engineer at Atlas Climate: built a design system used by 4 teams, dashboard rebuild cut load time 60%.
- 2018-2021 Product Designer at Bloop Labs: onboarding lifted activation 22%.
- BA Interaction Design, Northfield School of Art.
- Projects: Loopline (game-boy-like habit tracker, 12k daily users), Fizz Soda rebrand (+38% sales), Puddle Synth (music from water ripples), Atlas Dashboard, Midnight Zine (risograph), Desk Buddies (robots reacting to Slack status), essay "Why Software Should Be Fun".
- Skills: React, TypeScript, Next.js, Figma, branding, design systems, illustration, Web Audio, Canvas, hardware prototyping, writing.
- Open to freelance projects and interesting full-time roles. Visitors can book a call in the Booking section or send a message in the Contact section.
If you don't know something, say so and suggest the contact form.`;

export const askAgent = createServerFn({ method: "POST" })
  .inputValidator((d) => inputSchema.parse(d))
  .handler(async ({ data }) => {
    const { streamResponse, GatewayError } = await import("@lovable.dev/ai-gateway");
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions: PERSONA,
        input: data.messages.map((m) => ({ role: m.role, content: m.content })),
      });
      let text = "";
      for await (const event of stream) {
        if (event.type === "response.output_text.delta") text += event.delta;
      }
      return { reply: text.trim() || "Hmm, I lost my words there. Try asking again?", error: null as string | null };
    } catch (err) {
      if (err instanceof GatewayError) {
        console.error("agent gateway error", err.code, err.httpStatus);
        if (err.httpStatus === 429) return { reply: "", error: "I'm getting lots of questions right now. Try again in a minute!" };
        if (err.httpStatus === 402) return { reply: "", error: "The voice twin is resting right now. Please use the contact form instead." };
      } else {
        console.error("agent error", err);
      }
      return { reply: "", error: "Something went wrong. Please try again." };
    }
  });
