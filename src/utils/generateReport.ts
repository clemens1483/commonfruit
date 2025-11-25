import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: Bun.env.GEMINI_API_KEY });


export async function generateReport(content: string): Promise<string> {
  const prompt = `Your task is to compile a report of the most important changes in a html diff\nThe change diff are structured in a unified way and have been produced using the diff npm package. +\nindicates line added, - indicates line removed. They represent difference in two html snapshots\ntaken of the same webpage.\n\nYou MUST adhere to the following points:\n* The report must be no longer than 200 words.\n* You must not report on changes to any html tags\n* The report must focus on the most important changes\n*Be very careful to understand what has been genuinely deleted, added or changed. Consider the whole document as content might have moved.\n* Diff is between two html snapshots of a webpage\n\nChanges: ${content}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt
  });

  return response.text || '';
}

if (import.meta.main) {
  await generateReport("+woof-meow")
}
