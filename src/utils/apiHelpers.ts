// Modular API helper functions

// Note: In production, these should be environment variables
const GEMINI_API_KEY = "AIzaSyAQ3pBHRELTWYTlNe9wspLm7ZNhhyohdS4";
const STABILITY_API_KEY = "sk-HYjAASQRltDmaWaOSKUK5SoPMtwBDUbGJ2EmuxcYJKSKHpKw";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function generateText(prompt: string): Promise<ApiResponse<string>> {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `API Error: ${response.status} - ${
          errorData.error?.message || "Unknown error"
        }`
      );
    }

    const data = await response.json();
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const generatedText = data.candidates[0].content.parts[0].text;
      return { success: true, data: generatedText };
    } else {
      throw new Error("Invalid response format from API");
    }
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}

export async function generateCode(prompt: string): Promise<ApiResponse<string>> {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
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
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        `API Error: ${response.status} - ${
          errorData.error?.message || "Unknown error"
        }`
      );
    }

    const data = await response.json();
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      const generatedCode = data.candidates[0].content.parts[0].text;
      return { success: true, data: generatedCode };
    } else {
      throw new Error("Invalid response format from API");
    }
  } catch (error) {
    return { 
      success: false, 
      error: error instanceof Error ? error.message : "Unknown error" 
    };
  }
}

export async function generateImage(prompt: string): Promise<ApiResponse<string>> {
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