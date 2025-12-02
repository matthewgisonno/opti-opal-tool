import express from 'express';
import { ToolsService, tool, ParameterType } from '@optimizely-opal/opal-tools-sdk';

const app = express();
app.use(express.json());

// Initialize the Service
const toolsService = new ToolsService(app);

// --- Interfaces ---
interface AnalysisParams {
  content: string;
}

// --- The Logic ---
/**
 * Analyzes text for word count and reading time.
 */
async function analyzeContent(parameters: AnalysisParams) {
  const text = parameters.content || "";
  
  // 1. Calculate Word Count
  const wordCount = text.trim().split(/\s+/).length;

  // 2. Estimate Reading Time (avg 200 words per minute)
  const readingTimeMinutes = Math.ceil(wordCount / 200);

  // 3. Check for specific "power words" (simple example)
  const powerWords = ['exclusive', 'guaranteed', 'proven', 'free'];
  const foundPowerWords = powerWords.filter(pw => 
    text.toLowerCase().includes(pw)
  );

  return {
    word_count: wordCount,
    estimated_reading_time: `${readingTimeMinutes} min`,
    tone_check: foundPowerWords.length > 0 ? "Persuasive" : "Neutral",
    power_words_found: foundPowerWords
  };
}

// --- Tool Registration ---
tool({
  name: 'analyze-readability',
  description: 'Analyzes text for word count, reading time, and persuasive tone.',
  parameters: [
    {
      name: 'content',
      type: ParameterType.String,
      description: 'The marketing copy or text to analyze',
      required: true
    }
  ]
})(analyzeContent);

// --- Server Start ---
// Render assigns a port automatically via process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Opal Tool Service running on port ${PORT}`);
  console.log(`Discovery URL: https://<YOUR-RENDER-URL>/discovery`);
});