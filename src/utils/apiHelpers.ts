// Modular API helper functions

// Load API keys from environment variables
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const STABILITY_API_KEY = import.meta.env.VITE_STABILITY_API_KEY;

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// Helper function to estimate token count (rough approximation)
function estimateTokenCount(text: string): number {
  // Rough estimation: 1 token ≈ 4 characters for English text
  return Math.ceil(text.length / 4);
}

// Helper function to validate prompt length
function validatePromptLength(prompt: string, maxTokens: number = 30000): boolean {
  const estimatedTokens = estimateTokenCount(prompt);
  return estimatedTokens <= maxTokens;
}

export async function generateText(prompt: string): Promise<ApiResponse<string>> {
  // Check if API key is configured
  if (!GEMINI_API_KEY) {
    return {
      success: false,
      error: "Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file."
    };
  }

  // Validate prompt length
  if (!validatePromptLength(prompt)) {
    return {
      success: false,
      error: "Prompt is too long. Please reduce the length of your input."
    };
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 4096, // Increased from 1024
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = errorData.error?.message || "Unknown error";
      
      // Check for specific error types
      if (errorMessage.includes("quota") || errorMessage.includes("QUOTA_EXCEEDED")) {
        throw new Error("API quota exceeded. Please check your Gemini API usage limits.");
      } else if (errorMessage.includes("token") || errorMessage.includes("TOKEN_LIMIT")) {
        throw new Error("Token limit exceeded. Please reduce the length of your prompt or try again later.");
      } else {
        throw new Error(`API Error: ${response.status} - ${errorMessage}`);
      }
    }

    const data = await response.json();
    
    // Log the response for debugging
    console.log('Gemini API Response:', data);
    
    if (data.candidates && 
        data.candidates.length > 0 && 
        data.candidates[0] && 
        data.candidates[0].content && 
        data.candidates[0].content.parts && 
        data.candidates[0].content.parts.length > 0 &&
        data.candidates[0].content.parts[0].text) {
      const generatedText = data.candidates[0].content.parts[0].text;
      return { success: true, data: generatedText };
    } else {
      throw new Error(`Invalid response format from API. Response: ${JSON.stringify(data)}`);
    }
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}

export async function generateCode(prompt: string): Promise<ApiResponse<string>> {
  // Check if API key is configured
  if (!GEMINI_API_KEY) {
    return {
      success: false,
      error: "Gemini API key is not configured. Please add VITE_GEMINI_API_KEY to your .env file."
    };
  }

  // Validate prompt length
  if (!validatePromptLength(prompt)) {
    return {
      success: false,
      error: "Prompt is too long. Please reduce the length of your input."
    };
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Generate code for: ${prompt}. Please provide clean, well-commented code with proper formatting.`,
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 8192, // Increased from 2048 for code
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      const errorMessage = errorData.error?.message || "Unknown error";
      
      // Check for specific error types
      if (errorMessage.includes("quota") || errorMessage.includes("QUOTA_EXCEEDED")) {
        throw new Error("API quota exceeded. Please check your Gemini API usage limits.");
      } else if (errorMessage.includes("token") || errorMessage.includes("TOKEN_LIMIT")) {
        throw new Error("Token limit exceeded. Please reduce the length of your prompt or try again later.");
      } else {
        throw new Error(`API Error: ${response.status} - ${errorMessage}`);
      }
    }

    const data = await response.json();
    
    // Log the response for debugging
    console.log('Gemini API Response (Code):', data);
    
    if (data.candidates && 
        data.candidates.length > 0 && 
        data.candidates[0] && 
        data.candidates[0].content && 
        data.candidates[0].content.parts && 
        data.candidates[0].content.parts.length > 0 &&
        data.candidates[0].content.parts[0].text) {
      const generatedCode = data.candidates[0].content.parts[0].text;
      return { success: true, data: generatedCode };
    } else {
      throw new Error(`Invalid response format from API. Response: ${JSON.stringify(data)}`);
    }
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}

export async function generateImage(prompt: string): Promise<ApiResponse<string>> {
  // Check if API key is configured
  if (!STABILITY_API_KEY) {
    return {
      success: false,
      error: "Stability AI API key is not configured. Please add VITE_STABILITY_API_KEY to your .env file."
    };
  }

  try {
    const response = await fetch(
      "https://api.stability.ai/v2beta/stable-image/generate/core",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${STABILITY_API_KEY}`,
          Accept: "image/*",
        },
        body: (() => {
          const formData = new FormData();
          formData.append("prompt", prompt);
          formData.append("output_format", "png");
          formData.append("aspect_ratio", "1:1");
          return formData;
        })(),
      }
    );

    if (!response.ok) {
      let errorMessage;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const errorData = await response.json();
        errorMessage =
          errorData.message || errorData.error || `HTTP ${response.status}`;
      } else {
        const errorText = await response.text();
        errorMessage = `HTTP ${response.status}: ${errorText}`;
      }
      throw new Error(`Image generation failed: ${errorMessage}`);
    }

    const imageBlob = await response.blob();
    if (imageBlob.size === 0) {
      throw new Error("Received empty image data");
    }

    const imageUrl = URL.createObjectURL(imageBlob);
    return { success: true, data: imageUrl };
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}