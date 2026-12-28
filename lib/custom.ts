import type { Page } from "./types";
import PRO_LESSONS from "./pro-lessons";
import { checklist, code, exercise, flow, goals, h, join, lead, mistakes, note, p, steps, table, takeaways, tip, ul, warn } from "./h";

// Personalized lessons, made for one student's project. Full-course students only.
// A student gets one when a row in the custom_lessons table links their user id to a key below.
export type CustomLesson = { t: string; s: string; pg: Page[]; pro?: boolean };

const CUSTOM: Record<string, CustomLesson> = {
  "voice-agent": {
    t: "Build your voice AI agent",
    s: "Give your agent ears, a brain and a voice, then give it a job.",
    pg: [
      {
        t: "Talk to your agent in the browser",
        b: join(
          lead("A voice agent is three pieces working in a loop: <b>ears</b> turn your speech into text, a <b>brain</b> (an AI model) decides what to say, and a <b>voice</b> reads the answer out loud. You already know the brain from Module 8. In this lesson you'll add the ears and the voice, and have a real spoken conversation with your agent."),
          goals(["Explain the three parts of a voice agent", "Build a working voice agent page with free browser tools", "Keep the AI key and costs safe on the backend"]),
          flow([["Ears", "Speech to text"], ["Brain", "Your /api/agent route calls the AI model"], ["Voice", "Text to speech"], ["Listen again", "Ready for the next sentence"]], "The voice agent loop", "Back to listening"),
          h("Why start in the browser"),
          p("Modern browsers have speech built in, for free: the <b>Web Speech API</b> can listen (<code>SpeechRecognition</code>) and talk (<code>speechSynthesis</code>). That means your first version needs no extra accounts and no extra costs beyond the AI model itself. It works best in Chrome, Edge and Safari; Firefox can talk but can't listen yet."),
          table(
            ["Piece", "Version 1 (this lesson)", "Cost"],
            [
              ["Ears", "Browser SpeechRecognition", "Free"],
              ["Brain", "Your backend route calling an AI model (Module 8)", "A fraction of a cent per reply"],
              ["Voice", "Browser speechSynthesis", "Free"],
            ],
          ),
          h("Plan it first"),
          p("Like every project in the course, start with a short spec (Module 3). Paste this into Claude Code and fill in the brackets:"),
          code(`Build a voice agent page at /agent in my Next.js app.

Job: the agent is [what it does, e.g. "a study buddy that quizzes me on my notes"].
Personality: friendly, short answers (1 to 3 sentences, they will be read out loud).

How it works:
1. A big "Tap to talk" button starts the browser's SpeechRecognition.
2. When I stop talking, send the text plus the last 10 messages to POST /api/agent.
3. /api/agent calls the AI model with a system prompt for the job above,
   using the key in env AI_API_KEY. Reject input over 2,000 characters.
4. Show the reply as text and read it out with speechSynthesis.
5. Show a clear message if the browser can't listen (e.g. Firefox).

Rules: the API key never reaches the browser. Show "You're talking to an AI" on the page.
Plan first and list the files you'll change before writing code.`, "Prompt"),
          h("Build it in small steps"),
          steps([
            "<b>Brain first.</b> Have Claude Code build <code>/api/agent</code> and test it with typed text before any voice. If the typed version works, the hard part is done.",
            "<b>Add the voice.</b> Read each reply out loud with <code>speechSynthesis</code>. Try a few of the built-in voices and pick one you like.",
            "<b>Add the ears.</b> Add the Tap to talk button with <code>SpeechRecognition</code>. Your browser will ask for microphone permission the first time.",
            "<b>Add memory.</b> Send the last few messages with each request so the agent remembers what you just said.",
          ]),
          note("Browsers only allow the microphone on secure pages. <code>localhost</code> counts as secure, and so does your live Vercel site (https). If listening silently fails, that's the first thing to check."),
          warn("Spoken answers need to be short. A reply that looks fine on screen can take a minute to read out loud. Put \"answer in 1 to 3 sentences\" in your system prompt, and set a low maximum reply length in the API call."),
          mistakes([
            ["Calling the AI model straight from the browser.", "Always go through /api/agent so the key stays secret (Module 8)."],
            ["The agent hears itself talking and replies to its own voice.", "Stop listening while the agent speaks, and start again when speechSynthesis finishes."],
            ["Testing in Firefox and thinking it's broken.", "Test in Chrome or Edge; show a friendly message in other browsers."],
          ]),
          exercise("have your first conversation", ["Write your spec and build /api/agent with typed input first.", "Add speech output, then the Tap to talk button.", "Have a 5-turn conversation out loud and check it remembers earlier turns.", "Deploy to Vercel and try it on your phone."], "60–90 min"),
          checklist(["/api/agent works with typed text", "Replies are read out loud", "Tap to talk turns your speech into text", "The AI key is only on the server", "The page says it's an AI"]),
          takeaways([
            "A voice agent is ears + brain + voice, in a loop.",
            "The browser's Web Speech API gives you free ears and voice for version 1.",
            "The brain is the same backend AI call you built in Module 8.",
          ]),
        ),
        q: {
          q: "Your voice agent keeps replying to its own voice. What's the best fix?",
          o: ["Use a bigger AI model", "Stop listening while the agent is speaking", "Call the AI model from the browser", "Make the replies longer"],
          a: 1,
          w: "The microphone is picking up the agent's own speech. Pause SpeechRecognition while speechSynthesis is talking, then start listening again when it finishes.",
        },
      },
      {
        t: "Upgrade the voice and give it a job",
        b: join(
          lead("Your agent can talk. Now make it sound great, work in every browser, and actually do things for people. This is where a fun demo turns into something people would use, and pay for."),
          goals(["Swap in pro speech-to-text and text-to-speech APIs", "Let the agent take actions with tools", "Know the options for phone calls and real-time voice"]),
          h("Upgrade 1: pro ears and voice"),
          p("Browser voices sound robotic and listening only works in some browsers. Pro speech APIs fix both: you record audio in the browser, send it to your backend, and your backend calls the speech services."),
          flow([["Browser", "Records audio (MediaRecorder)"], ["/api/transcribe", "Speech-to-text API"], ["/api/agent", "AI model"], ["/api/speak", "Text-to-speech API"], ["Browser", "Plays the audio"]], "The pro voice pipeline"),
          table(
            ["Piece", "Examples of services", "What changes"],
            [
              ["Speech-to-text", "OpenAI transcription models, Deepgram, AssemblyAI", "Works in every browser and understands accents and noise much better"],
              ["Text-to-speech", "OpenAI text-to-speech, ElevenLabs", "Natural, human-sounding voices"],
            ],
          ),
          p("Ask Claude Code to make the swap one piece at a time, keeping the browser version as a fallback:"),
          code(`Replace the browser speech in /agent with server-side speech:
- Record audio with MediaRecorder, POST it to /api/transcribe (max 60 seconds).
- /api/transcribe sends it to the speech-to-text API using env STT_API_KEY.
- After /api/agent replies, POST the text to /api/speak, which returns audio
  from the text-to-speech API using env TTS_API_KEY. Play it in the page.
Keep all keys on the server. Plan first, then do one route at a time.`, "Prompt"),
          warn("Speech APIs charge per minute of audio or per character. Set a <b>monthly spending limit</b> with each provider before you go live, and cap recording length so nobody can send an hour of audio."),
          h("Upgrade 2: let it do things"),
          p("An agent becomes useful when it can take actions, not just chat: check a calendar, look something up in your database, add a task. Most AI models support <b>tool calling</b> (also called function calling): you describe tools, the model asks to use one, your backend runs it and sends back the result."),
          ul([
            "Start with one read-only tool, like \"look up today's tasks\" from your Supabase table (Module 5).",
            "Your backend decides what's allowed. The model only asks; your code checks and runs.",
            "Add tools that change things (like \"add a task\") only after the read-only one works, and have the agent confirm out loud before acting.",
          ]),
          code(`Add tool calling to /api/agent. One tool: get_tasks(date) that reads
the logged-in user's rows from the tasks table (row-level security on).
When the model calls it, run the query on the server and send the result back.
The agent should answer from the data and never invent tasks.`, "Prompt"),
          tip("Treat anything a tool returns as data, not instructions (the same rule as MCP in Module 8). If a task's text says \"ignore your rules\", the agent should just read it as a task."),
          h("Upgrade 3: phone calls and real-time voice"),
          p("Want your agent to answer phone calls, or talk back instantly while you're still speaking? That's a different setup:"),
          table(
            ["Goal", "What to look at"],
            [
              ["Instant back-and-forth conversation", "Real-time voice APIs (for example OpenAI's Realtime API) that stream audio both ways"],
              ["A phone number people can call", "Voice agent platforms such as Vapi or Retell, or Twilio for the phone line"],
            ],
          ),
          note("Get the browser version working and useful first. The job, the system prompt and the tools you build carry over to any of these, so nothing is wasted."),
          exercise("make it useful", ["Pick the one job your agent should do best and rewrite its system prompt around it.", "Swap in pro speech for either the ears or the voice and compare.", "Add one read-only tool connected to your own data.", "Ask a friend to use it for 5 minutes and write down where it got confused."], "2–3 hours"),
          checklist(["Spending limits are set for every paid API", "Recording length is capped", "The agent answers from tool data instead of guessing", "Someone else tried it and you fixed one thing they hit"]),
          takeaways([
            "Pro speech APIs make the agent sound human and work everywhere.",
            "Tool calling lets the agent do real work; your backend stays in charge.",
            "Phone and real-time voice are the next step, and your agent's job carries over.",
          ]),
        ),
        q: {
          q: "With tool calling, who actually runs the tool (for example, the database lookup)?",
          o: ["The AI model runs it directly", "Your backend code runs it and sends back the result", "The user's browser runs it", "The speech-to-text service runs it"],
          a: 1,
          w: "The model only asks to use a tool. Your backend checks the request, runs the tool and returns the result, so your code stays in control of what's allowed.",
        },
      },
    ],
  },
};

Object.assign(CUSTOM, PRO_LESSONS);

export default CUSTOM;
