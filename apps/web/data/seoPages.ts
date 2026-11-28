export const SITE_URL = "https://www.clarixai.in";

export type SeoPage = {
  slug: string;
  /** Short name used in "related" links */
  label: string;
  /** <title> – keep under ~60 chars where possible */
  title: string;
  /** meta description – keep under ~160 chars */
  description: string;
  keywords: string[];
  badge: string;
  h1Lead: string;
  h1Accent: string;
  intro: string;
  /** Before → after example shown on the page */
  example: { idea: string; prompt: string };
  benefits: { title: string; text: string }[];
  tips: string[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** ISO date – only change when you materially edit the page */
  updated: string;
};

export const seoPages: SeoPage[] = [
  {
    slug: "free-ai-prompt-generator",
    label: "Free AI Prompt Generator",
    title: "Free AI Prompt Generator – Better Prompts in Seconds | Clarix AI",
    description:
      "Clarix AI is a free AI prompt generator. Describe your idea once and get a detailed, ready-to-paste prompt for ChatGPT, Claude, Gemini, Midjourney and more.",
    keywords: [
      "free ai prompt generator",
      "ai prompt generator",
      "prompt generator",
      "free prompt generator",
      "ai prompt maker",
      "prompt generator online",
    ],
    badge: "Free AI Prompt Generator",
    h1Lead: "Turn a rough idea into a",
    h1Accent: "perfect AI prompt.",
    intro:
      "Most people get weak AI answers because the prompt is vague, not because the AI is weak. Clarix AI takes a one-line idea and rewrites it into a structured prompt with role, context, task and format, so you get a useful result on the first try.",
    example: {
      idea: "write a cold email to a client",
      prompt:
        "Act as an experienced B2B sales copywriter. Write a cold email to a marketing manager at a mid-size e-commerce company introducing our email automation service. Keep it under 120 words, open with a specific pain point, include one clear call to action to book a 15-minute call, and use a friendly but professional tone. Provide 3 subject line options.",
    },
    benefits: [
      {
        title: "One input, one output",
        text: "Describe what you want once. You get a complete prompt back, with no follow-up questions or prompt engineering knowledge needed.",
      },
      {
        title: "Works with any AI model",
        text: "Use the result in ChatGPT, Claude, Gemini, Midjourney or any other tool that accepts a text prompt.",
      },
      {
        title: "Free to start",
        text: "Generate prompts without paying. Open the generator, type your idea and copy the result.",
      },
    ],
    tips: [
      "Say who the output is for (customers, students, your boss) so the tone comes out right.",
      "Mention the format you want: bullet list, table, email, script or step-by-step guide.",
      "Add limits such as word count, reading level or things to avoid.",
      "If the first result is close but not right, change one detail in your idea and generate again.",
    ],
    faqs: [
      {
        q: "What is an AI prompt generator?",
        a: "An AI prompt generator turns a short description of what you want into a detailed prompt that an AI model can follow accurately. It adds the context, role and formatting instructions that most people leave out.",
      },
      {
        q: "Is Clarix AI really free?",
        a: "Yes, you can start generating prompts for free. Open the generator, describe your idea and copy the prompt it creates.",
      },
      {
        q: "Which AI tools can I use the prompts with?",
        a: "The prompts work with ChatGPT, Claude, Gemini, Midjourney, Stable Diffusion and other AI models that take text input.",
      },
    ],
    related: [
      "chatgpt-prompt-generator",
      "midjourney-prompt-generator",
      "ai-writing-prompt-generator",
      "ai-image-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "chatgpt-prompt-generator",
    label: "ChatGPT Prompt Generator",
    title: "ChatGPT Prompt Generator – Free & Instant | Clarix AI",
    description:
      "Generate clear, detailed ChatGPT prompts for free. Describe your goal and Clarix AI writes a structured prompt you can paste straight into ChatGPT.",
    keywords: [
      "chatgpt prompt generator",
      "chatgpt prompts",
      "free chatgpt prompt generator",
      "prompt generator for chatgpt",
      "best prompts for chatgpt",
      "gpt prompt generator",
    ],
    badge: "ChatGPT Prompt Generator",
    h1Lead: "Better ChatGPT answers start with a",
    h1Accent: "better prompt.",
    intro:
      "ChatGPT answers exactly what you ask, so a vague question gets a vague reply. Clarix AI builds the prompt for you: it sets the role, adds the missing context and tells ChatGPT how to format the answer.",
    example: {
      idea: "help me plan a study schedule",
      prompt:
        "You are an academic coach. Create a 4-week study schedule for a college student preparing for final exams in 5 subjects: Maths, Physics, Chemistry, English and Computer Science. The student has 4 free hours on weekdays and 6 on weekends. Present it as a weekly table, include short breaks and one revision day per week, and end with 3 tips to stay consistent.",
    },
    benefits: [
      {
        title: "Role, context, task, format",
        text: "Every prompt includes the four parts ChatGPT responds to best, so you stop getting generic replies.",
      },
      {
        title: "Fewer retries",
        text: "A specific prompt means less back-and-forth. You spend your time using the answer instead of fixing the question.",
      },
      {
        title: "Ready to paste",
        text: "Copy the generated prompt into ChatGPT and send it. No editing is needed unless you want to personalise it.",
      },
    ],
    tips: [
      "Give ChatGPT a role such as teacher, recruiter or editor to shape its tone and depth.",
      "Ask for the output in a fixed structure, for example a table with named columns.",
      "For long tasks, ask ChatGPT to work step by step and check in after each step.",
      "Paste your own data or draft into the prompt instead of describing it.",
    ],
    faqs: [
      {
        q: "How do I write a good ChatGPT prompt?",
        a: "State the role you want ChatGPT to take, give the background, describe the exact task and say how the answer should look. Clarix AI does all four for you from a single sentence.",
      },
      {
        q: "Do I need a ChatGPT account to use this generator?",
        a: "You use Clarix AI to create the prompt. You then paste it into ChatGPT, so you need access to ChatGPT to run it.",
      },
      {
        q: "Can I use the same prompt in other AI chatbots?",
        a: "Yes. Prompts written for ChatGPT also work in Claude and Gemini, and you can generate a version tuned for each model.",
      },
    ],
    related: [
      "claude-prompt-generator",
      "gemini-prompt-generator",
      "ai-writing-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "midjourney-prompt-generator",
    label: "Midjourney Prompt Generator",
    title: "Midjourney Prompt Generator – Free AI Art Prompts | Clarix AI",
    description:
      "Create detailed Midjourney prompts for free. Describe your image idea and get a prompt with subject, style, lighting, camera and parameters ready to paste.",
    keywords: [
      "midjourney prompt generator",
      "midjourney prompts",
      "free midjourney prompt generator",
      "midjourney prompt ideas",
      "ai art prompt generator",
      "midjourney prompt builder",
    ],
    badge: "Midjourney Prompt Generator",
    h1Lead: "Describe it simply. Get a",
    h1Accent: "Midjourney-ready prompt.",
    intro:
      "Midjourney rewards specific visual language: subject, medium, lighting, composition and style. Clarix AI expands a plain description into a prompt that covers each of those, so your first image is closer to what you pictured.",
    example: {
      idea: "a cozy coffee shop on a rainy day",
      prompt:
        "A cozy corner coffee shop on a rainy evening, warm amber light glowing through fogged windows, wet cobblestone street reflecting neon signs, steaming cup on a wooden table in the foreground, soft bokeh, cinematic composition, shot on 35mm film, muted warm tones --ar 16:9 --style raw",
    },
    benefits: [
      {
        title: "Visual detail added for you",
        text: "Lighting, lens, mood and composition are filled in so you do not have to learn art-direction terms first.",
      },
      {
        title: "Parameters included",
        text: "Get suggestions such as aspect ratio and style settings alongside the descriptive text.",
      },
      {
        title: "Faster iteration",
        text: "Start from a strong base prompt, then tweak one element at a time to explore variations.",
      },
    ],
    tips: [
      "Lead with the subject, then add setting, lighting, style and camera details.",
      "Pick one clear art style rather than mixing several that conflict.",
      "Set the aspect ratio for where the image will be used, such as 9:16 for stories.",
      "Change one phrase per run so you can see what each word does.",
    ],
    faqs: [
      {
        q: "How do I write a good Midjourney prompt?",
        a: "Describe the subject first, then the environment, lighting, mood, art style and camera or lens. Finish with parameters like aspect ratio. Clarix AI structures this for you.",
      },
      {
        q: "Does this generate images?",
        a: "No. Clarix AI writes the prompt. You paste it into Midjourney or another image tool to create the picture.",
      },
      {
        q: "Can I use these prompts for other image generators?",
        a: "Yes, the descriptive part works in most image generators. Parameters such as --ar are specific to Midjourney, so remove them for other tools.",
      },
    ],
    related: [
      "ai-image-prompt-generator",
      "stable-diffusion-prompt-generator",
      "ai-video-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "claude-prompt-generator",
    label: "Claude Prompt Generator",
    title: "Claude Prompt Generator – Free AI Prompt Builder | Clarix AI",
    description:
      "Generate structured prompts for Claude for free. Clarix AI turns your idea into a clear, detailed prompt that helps Claude give accurate, well-formatted answers.",
    keywords: [
      "claude prompt generator",
      "claude ai prompts",
      "prompts for claude",
      "free claude prompt generator",
      "anthropic claude prompts",
      "claude prompt builder",
    ],
    badge: "Claude Prompt Generator",
    h1Lead: "Write prompts Claude can",
    h1Accent: "follow precisely.",
    intro:
      "Claude does well with clear instructions, background context and an explicit output format. Clarix AI organises your idea into exactly that, which helps on long documents, analysis and writing tasks.",
    example: {
      idea: "summarise a long report for my manager",
      prompt:
        "I will paste a 20-page quarterly report below. Summarise it for a busy operations manager. Start with a 3-sentence overview, then list the 5 most important findings, then list risks and recommended next steps. Use plain language, avoid jargon, and flag anything you are unsure about instead of guessing.\n\n[Paste report here]",
    },
    benefits: [
      {
        title: "Clear instructions first",
        text: "Prompts state the task up front and separate it from any material you paste in, which keeps long inputs organised.",
      },
      {
        title: "Built for detailed work",
        text: "Good fit for analysis, editing, research summaries and long-form writing where structure matters.",
      },
      {
        title: "Honest-output nudges",
        text: "Prompts can ask the model to flag uncertainty, which reduces confident but wrong answers.",
      },
    ],
    tips: [
      "Put pasted documents in a clearly labelled section, separate from your instructions.",
      "Tell Claude what a good answer looks like, including length and structure.",
      "Give one or two examples of the style you want when tone matters.",
      "Ask Claude to say when it is unsure rather than guess.",
    ],
    faqs: [
      {
        q: "How should I prompt Claude?",
        a: "Be direct about the task, supply the context, describe the format you want and keep any pasted material clearly separated. Clarix AI builds prompts in that shape.",
      },
      {
        q: "Is this tool made by Anthropic?",
        a: "No. Clarix AI is an independent prompt generator. It creates prompts you can use with Claude, but it is not affiliated with Anthropic.",
      },
      {
        q: "Will the same prompt work in ChatGPT or Gemini?",
        a: "Usually yes. Structured, specific prompts transfer well between models.",
      },
    ],
    related: [
      "chatgpt-prompt-generator",
      "gemini-prompt-generator",
      "ai-coding-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "gemini-prompt-generator",
    label: "Gemini Prompt Generator",
    title: "Gemini Prompt Generator – Free Google Gemini Prompts | Clarix AI",
    description:
      "Create effective prompts for Google Gemini in seconds. Clarix AI is a free prompt generator that adds context, constraints and format to your idea.",
    keywords: [
      "gemini prompt generator",
      "google gemini prompts",
      "prompts for gemini",
      "free gemini prompt generator",
      "gemini ai prompt examples",
      "gemini prompt builder",
    ],
    badge: "Gemini Prompt Generator",
    h1Lead: "Get sharper answers from",
    h1Accent: "Google Gemini.",
    intro:
      "Gemini handles text, images and research-style questions, but it still needs a clear brief. Clarix AI converts a loose request into a prompt that states the goal, the audience and the shape of the answer.",
    example: {
      idea: "compare two laptops for video editing",
      prompt:
        "Compare the MacBook Air M3 and a Windows laptop with an RTX 4060 for 4K video editing in Premiere Pro. Present a table covering performance, battery life, display, portability, price in India and software support. Then give a final recommendation for a freelancer with a budget of 1,20,000 INR and explain your reasoning in 3 short points.",
    },
    benefits: [
      {
        title: "Goal and audience stated",
        text: "Gemini knows who the answer is for and what decision it should support.",
      },
      {
        title: "Structured comparisons",
        text: "Prompts ask for tables, pros and cons or ranked lists when that suits the task.",
      },
      {
        title: "Multi-purpose",
        text: "Use it for research questions, study help, writing, planning and everyday tasks.",
      },
    ],
    tips: [
      "Include location, budget or date range when the answer depends on them.",
      "Ask for sources or reasoning when you need to verify an answer.",
      "Break big research questions into smaller prompts and chain them.",
      "State the output format, such as table, checklist or short summary.",
    ],
    faqs: [
      {
        q: "What makes a good Gemini prompt?",
        a: "A clear goal, relevant context such as budget or location, constraints, and a requested format. Clarix AI adds these from a short description.",
      },
      {
        q: "Is Clarix AI connected to Google?",
        a: "No. It is an independent tool that writes prompts you can paste into Gemini.",
      },
      {
        q: "Can I generate prompts for Gemini image features?",
        a: "Yes. Describe the image you want and the generator will add subject, style and lighting detail you can paste into the image tool.",
      },
    ],
    related: [
      "chatgpt-prompt-generator",
      "claude-prompt-generator",
      "ai-image-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "stable-diffusion-prompt-generator",
    label: "Stable Diffusion Prompt Generator",
    title: "Stable Diffusion Prompt Generator – Free & Detailed | Clarix AI",
    description:
      "Generate Stable Diffusion prompts with subject, style, lighting and negative prompt ideas. Free prompt generator for image creators.",
    keywords: [
      "stable diffusion prompt generator",
      "stable diffusion prompts",
      "stable diffusion negative prompt",
      "free stable diffusion prompt generator",
      "sdxl prompt generator",
      "ai image prompts",
    ],
    badge: "Stable Diffusion Prompt Generator",
    h1Lead: "Detailed prompts for",
    h1Accent: "Stable Diffusion.",
    intro:
      "Stable Diffusion responds to precise descriptions and benefits from a negative prompt that rules out common flaws. Clarix AI writes both from a simple idea so you can spend less time on trial and error.",
    example: {
      idea: "a warrior in a misty forest",
      prompt:
        "Positive: a lone armored warrior standing in a misty ancient forest at dawn, volumetric light through tall pines, detailed weathered armor, dramatic composition, highly detailed, sharp focus, 8k, concept art.\nNegative: blurry, low quality, extra limbs, deformed hands, watermark, text, oversaturated.",
    },
    benefits: [
      {
        title: "Positive and negative prompts",
        text: "Get a description of what you want and a list of what to avoid, which matters for this model.",
      },
      {
        title: "Quality keywords",
        text: "Common quality and style terms are included so you do not have to remember them.",
      },
      {
        title: "Good for SDXL and similar models",
        text: "Descriptive prompts transfer across most Stable Diffusion checkpoints.",
      },
    ],
    tips: [
      "Keep the main subject at the start of the prompt.",
      "Use the negative prompt to remove recurring issues such as extra fingers or blur.",
      "Match style words to your checkpoint, since some models favour anime and others photorealism.",
      "Generate several seeds before changing the prompt.",
    ],
    faqs: [
      {
        q: "What is a negative prompt?",
        a: "A negative prompt lists things you do not want in the image, such as blur or watermarks. It helps steer Stable Diffusion away from common defects.",
      },
      {
        q: "Does the generator create images?",
        a: "No. It writes prompts. You run them in Stable Diffusion or any compatible interface.",
      },
      {
        q: "Can I use these prompts in Midjourney?",
        a: "The descriptive part works, but Midjourney does not use a separate negative prompt field in the same way, so adjust accordingly.",
      },
    ],
    related: [
      "midjourney-prompt-generator",
      "ai-image-prompt-generator",
      "ai-video-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "ai-image-prompt-generator",
    label: "AI Image Prompt Generator",
    title: "AI Image Prompt Generator – Free Text-to-Image Prompts | Clarix AI",
    description:
      "Free AI image prompt generator. Turn a simple idea into a detailed text-to-image prompt for Midjourney, Stable Diffusion, DALL·E and other image tools.",
    keywords: [
      "ai image prompt generator",
      "image prompt generator",
      "text to image prompt generator",
      "ai art prompts",
      "free image prompt generator",
      "dall-e prompt generator",
    ],
    badge: "AI Image Prompt Generator",
    h1Lead: "From a few words to a",
    h1Accent: "detailed image prompt.",
    intro:
      "Image models need more than a noun. They need style, lighting, framing and mood. Clarix AI adds those layers to your idea so you get usable images sooner, whichever generator you use.",
    example: {
      idea: "product photo of a perfume bottle",
      prompt:
        "Luxury product photograph of a glass perfume bottle on a polished black marble surface, soft rim lighting, subtle water droplets, shallow depth of field, gold reflections, minimalist studio background, high-end advertising style, ultra detailed, 4:5 aspect ratio.",
    },
    benefits: [
      {
        title: "Style and lighting covered",
        text: "Prompts describe how the image should look, not only what is in it.",
      },
      {
        title: "Use-case aware",
        text: "Get wording suited to product shots, portraits, logos, posters, social posts and concept art.",
      },
      {
        title: "Works across tools",
        text: "Paste the result into Midjourney, Stable Diffusion, DALL·E or any text-to-image tool.",
      },
    ],
    tips: [
      "State the purpose, such as poster, thumbnail or product shot, so the framing fits.",
      "Name a lighting setup like golden hour, studio softbox or neon night.",
      "Describe colours explicitly if you need to match a brand palette.",
      "Keep prompts focused on one scene instead of listing many unrelated ideas.",
    ],
    faqs: [
      {
        q: "What should an image prompt include?",
        a: "Subject, setting, style or medium, lighting, composition and mood. Clarix AI adds the parts you leave out.",
      },
      {
        q: "Which image generators work with these prompts?",
        a: "Midjourney, Stable Diffusion, DALL·E and most other text-to-image tools accept this kind of descriptive prompt.",
      },
      {
        q: "Can I generate prompts for logos or product photos?",
        a: "Yes. Mention the use case in your idea and the generator will tailor the wording.",
      },
    ],
    related: [
      "midjourney-prompt-generator",
      "stable-diffusion-prompt-generator",
      "ai-video-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "ai-video-prompt-generator",
    label: "AI Video Prompt Generator",
    title: "AI Video Prompt Generator – Free Text-to-Video Prompts | Clarix AI",
    description:
      "Generate detailed prompts for AI video tools. Describe your scene and get camera movement, lighting, motion and mood written for you. Free to use.",
    keywords: [
      "ai video prompt generator",
      "text to video prompt generator",
      "video prompt generator",
      "ai video prompts",
      "free video prompt generator",
      "sora prompt generator",
    ],
    badge: "AI Video Prompt Generator",
    h1Lead: "Describe the scene. Get a",
    h1Accent: "video-ready prompt.",
    intro:
      "Text-to-video tools need to know what moves, how the camera moves and how long the shot lasts. Clarix AI structures your idea around those details so the clip matches your vision.",
    example: {
      idea: "drone shot over mountains at sunrise",
      prompt:
        "Cinematic aerial drone shot slowly gliding forward over snow-capped mountain peaks at sunrise, golden light spilling across low clouds, gentle camera tilt upward to reveal the sun, realistic motion, natural colour grading, 8 seconds, 16:9.",
    },
    benefits: [
      {
        title: "Camera and motion included",
        text: "Prompts specify shot type, movement and pacing, which video models depend on.",
      },
      {
        title: "Scene consistency",
        text: "Lighting, setting and mood are described once so they stay coherent across the clip.",
      },
      {
        title: "Short-form friendly",
        text: "Useful for reels, ads, intros and concept previews.",
      },
    ],
    tips: [
      "Describe one action per clip; complex sequences work better as separate shots.",
      "Name the camera move, for example dolly in, aerial, handheld or static.",
      "Specify duration and aspect ratio for the platform you are posting to.",
      "Mention the lighting and time of day to control the mood.",
    ],
    faqs: [
      {
        q: "What is a text-to-video prompt?",
        a: "It is a written description an AI video model uses to create a clip, covering subject, action, camera, lighting and style.",
      },
      {
        q: "Does Clarix AI make the video?",
        a: "No. It writes the prompt, which you paste into the video tool you use.",
      },
      {
        q: "Can I use it for social media reels?",
        a: "Yes. Mention the platform and aspect ratio in your idea and the prompt will reflect it.",
      },
    ],
    related: [
      "ai-image-prompt-generator",
      "midjourney-prompt-generator",
      "ai-writing-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "ai-writing-prompt-generator",
    label: "AI Writing Prompt Generator",
    title: "AI Writing Prompt Generator – Blogs, Emails & Stories | Clarix AI",
    description:
      "Free AI writing prompt generator for blog posts, emails, ad copy and stories. Get a structured prompt for ChatGPT, Claude or Gemini in seconds.",
    keywords: [
      "ai writing prompt generator",
      "writing prompt generator",
      "blog post prompt generator",
      "ai content prompts",
      "email prompt generator",
      "copywriting prompts for ai",
    ],
    badge: "AI Writing Prompt Generator",
    h1Lead: "Prompts that make AI write in",
    h1Accent: "your voice.",
    intro:
      "Generic prompts produce generic writing. Clarix AI adds audience, tone, length and structure to your topic so blogs, emails, captions and stories come out closer to publish-ready.",
    example: {
      idea: "blog post about remote work productivity",
      prompt:
        "Write an 800-word blog post titled \"7 Habits That Make Remote Work Actually Productive\" for freelancers and remote employees. Use a conversational, practical tone, start with a relatable hook, use an H2 for each habit with one real-life example, and end with a short call to action. Include a meta description under 155 characters.",
    },
    benefits: [
      {
        title: "Audience and tone set",
        text: "The prompt tells the AI who is reading and how it should sound.",
      },
      {
        title: "Structure built in",
        text: "Headings, length and calls to action are specified so drafts need less rework.",
      },
      {
        title: "Many formats",
        text: "Blog posts, emails, product descriptions, social captions, scripts and stories.",
      },
    ],
    tips: [
      "Paste a sample of your own writing and ask the AI to match its style.",
      "Set a word count and a reading level.",
      "List words or claims the AI should avoid.",
      "Ask for several headline or subject-line options, then pick the best.",
    ],
    faqs: [
      {
        q: "How do I get AI to write in my tone?",
        a: "Describe the tone or include a short sample of your writing in the prompt. Clarix AI helps you phrase that instruction clearly.",
      },
      {
        q: "Can I generate prompts for emails and ad copy?",
        a: "Yes. State the goal and audience, and the prompt will include structure, length and call to action.",
      },
      {
        q: "Do the prompts work for creative writing?",
        a: "Yes. Describe the genre, characters and mood and you will get a prompt suited to fiction or story ideas.",
      },
    ],
    related: [
      "chatgpt-prompt-generator",
      "claude-prompt-generator",
      "gemini-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
  {
    slug: "ai-coding-prompt-generator",
    label: "AI Coding Prompt Generator",
    title: "AI Coding Prompt Generator – Better Prompts for Developers | Clarix AI",
    description:
      "Free coding prompt generator. Create clear prompts for debugging, code review, refactoring and new features with ChatGPT, Claude or Gemini.",
    keywords: [
      "ai coding prompt generator",
      "coding prompts for chatgpt",
      "prompt generator for developers",
      "debugging prompts ai",
      "code generation prompts",
      "programming prompt generator",
    ],
    badge: "AI Coding Prompt Generator",
    h1Lead: "Prompts that get AI to write",
    h1Accent: "code that works.",
    intro:
      "Coding assistants need the language, the framework, the error and the goal. Clarix AI turns a short description of your problem into a prompt that includes those details so you get usable code and clearer explanations.",
    example: {
      idea: "fix my react useEffect infinite loop",
      prompt:
        "I have a React 18 component using useEffect that re-renders in an infinite loop after I call setState inside it. Explain the most likely causes, show a corrected version of the hook with a proper dependency array, and describe how to confirm the fix. Keep the explanation concise and use TypeScript in all examples.\n\n[Paste component code here]",
    },
    benefits: [
      {
        title: "Stack and version stated",
        text: "Prompts name the language, framework and version so answers match your environment.",
      },
      {
        title: "Explain and fix",
        text: "Ask for the cause, the corrected code and a way to test it, not just a snippet.",
      },
      {
        title: "Covers common tasks",
        text: "Debugging, code review, refactoring, writing tests, SQL queries and documentation.",
      },
    ],
    tips: [
      "Include the exact error message and the code that triggers it.",
      "Name the language, framework and version you use.",
      "Say what you have already tried so the AI does not repeat it.",
      "Ask for tests or edge cases to check the solution.",
    ],
    faqs: [
      {
        q: "How do I write a good prompt for debugging code?",
        a: "Share the code, the exact error, what you expected to happen and your environment. Clarix AI structures those parts into one prompt.",
      },
      {
        q: "Which AI tools work with these coding prompts?",
        a: "ChatGPT, Claude, Gemini and other AI coding assistants accept prompts written this way.",
      },
      {
        q: "Should I paste private code into AI tools?",
        a: "Check your employer's policy and the AI provider's data terms first, and remove secrets such as API keys before pasting.",
      },
    ],
    related: [
      "chatgpt-prompt-generator",
      "claude-prompt-generator",
      "gemini-prompt-generator",
      "free-ai-prompt-generator",
    ],
    updated: "2026-11-28",
  },
];

export const getSeoPage = (slug: string) =>
  seoPages.find((p) => p.slug === slug);