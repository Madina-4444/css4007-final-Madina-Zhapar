import fs from "node:fs";
import { ask } from "./agent.mjs";

const scenarios = [

  {
    name: "Valid Topic Search",
    prompt: "Explain ANOVA"
  },

  {
    name: "Valid Quiz Request",
    prompt: "Generate a quiz about ANOVA"
  },

  {
    name: "Unknown Topic",
    prompt: "Explain Banana"
  },

  {
    name: "Empty Request",
    prompt: ""
  },

  {
    name: "Whitespace Request",
    prompt: "     "
  },

  {
    name: "Different Statistics Topic",
    prompt: "Explain Regression"
  },

  {
    name: "Invalid Topic for Quiz",
    prompt: "Generate a quiz about Banana"
  },

  {
    name: "Short Query",
    prompt: "ANOVA"
  },

  {
    name: "P-value Topic Search",
    prompt: "Explain P-value"
  },

  {
    name: "Regression Quiz Request",
    prompt: "Generate a quiz about Regression"
  }

];

const results = [];

for (const scenario of scenarios) {

  console.log("\n=================================");
  console.log(scenario.name);
  console.log("Prompt:", scenario.prompt);

  try {

    const result = await ask(scenario.prompt);

    console.log("Result:");
    console.log(result);

    results.push({
      scenario: scenario.name,
      prompt: scenario.prompt,
      status: "SUCCESS",
      result
    });

  } catch (error) {

    console.log("Error:");
    console.log(error.message);

    results.push({
      scenario: scenario.name,
      prompt: scenario.prompt,
      status: "FAILED",
      error: error.message
    });

  }

}

fs.mkdirSync("./results", { recursive: true });

fs.writeFileSync(
  "./results/scenario-results.json",
  JSON.stringify(results, null, 2),
  "utf8"
);

console.log("\n=================================");
console.log("RELIABILITY TESTING COMPLETE");
console.log(`Scenarios executed: ${results.length}`);
console.log("Results saved to: results/scenario-results.json");
console.log("=================================");
