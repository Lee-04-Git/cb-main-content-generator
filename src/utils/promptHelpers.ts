// Modular prompt generation helpers

export const PROMPT_TEMPLATES = {
  text: [
    "Write a captivating short story about a mysterious time traveler who discovers their actions are creating paradoxes",
    "Create a professional and empathetic customer service email template for handling product complaints",
    "Generate an engaging product description for a revolutionary smart home device that learns user preferences",
    "Write an inspiring motivational speech for college graduates entering a challenging job market",
    "Create a detailed recipe blog post for nutritious breakfast bowls that busy professionals can make quickly",
    "Write a compelling cover letter template for someone changing careers into tech",
    "Generate a heartfelt wedding toast that balances humor with emotional sincerity",
    "Create a newsletter introduction for a sustainable living blog targeting young families"
  ],
  code: [
    "Build a responsive navigation bar with smooth hamburger menu animation using HTML, CSS, and vanilla JavaScript",
    "Create a modern todo list application with drag-and-drop functionality using React and TypeScript",
    "Generate a Python function that efficiently sorts a list of user objects by multiple criteria",
    "Design a CSS loading spinner with a pulsing gradient effect and smooth animations",
    "Build a React component for a dynamic user profile card with hover effects and social links",
    "Create a JavaScript function that implements debounced search with autocomplete suggestions",
    "Generate a Node.js API endpoint for user authentication with JWT tokens and proper error handling",
    "Build a responsive image gallery with lightbox functionality using vanilla JavaScript"
  ],
  image: [
    "A breathtaking futuristic cityscape at golden hour with flying vehicles and holographic billboards reflecting in glass towers",
    "A whimsical enchanted forest with bioluminescent mushrooms, floating fairy lights, and ancient twisted trees",
    "A warm and inviting artisan coffee shop with exposed brick walls, vintage furniture, and soft morning light streaming through large windows",
    "A lone astronaut exploring a vibrant alien landscape with twin moons, crystal formations, and otherworldly plant life",
    "A magical library with floating books, spiral staircases, warm candlelight, and shelves that stretch impossibly high",
    "A serene Japanese garden with a traditional tea house, koi pond, cherry blossoms, and stone lanterns at sunset",
    "A steampunk laboratory filled with brass instruments, glowing experiments, gears, and mysterious inventions",
    "A cozy mountain cabin interior with a crackling fireplace, vintage furnishings, and snow falling outside large windows"
  ]
};

export function getRandomPrompt(type: keyof typeof PROMPT_TEMPLATES): string {
  const prompts = PROMPT_TEMPLATES[type];
  return prompts[Math.floor(Math.random() * prompts.length)];
}

export function formatPromptForAPI(prompt: string, type: 'text' | 'code' | 'image'): string {
  switch (type) {
    case 'text':
      return prompt;
    case 'code':
      return `Generate code for: ${prompt}. Please provide clean, well-commented code with proper formatting.`;
    case 'image':
      return prompt;
    default:
      return prompt;
  }
}