import { getSuggestionsWithAI } from './src/services/geminiService.js';
import dotenv from 'dotenv';
dotenv.config();

async function test() {
  try {
    const res = await getSuggestionsWithAI("Experienced software engineer with a background in Python and Java.");
    console.log("Success:", res);
  } catch (err) {
    console.error("Error:", err);
  }
}

test();
