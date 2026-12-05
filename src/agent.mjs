import { complete } from "./model-client.mjs";
import { searchStatisticsTopic, generateQuiz } from "./tools.mjs";

function extractTopic(message) {
  const topics = [
    "ANOVA",
    "Regression",
    "Mean",
    "Median",
    "Mode",
    "Variance",
    "Standard Deviation",
    "P-value",
    "Hypothesis Testing",
    "Confidence Interval",
    "Correlation",
    "Normal Distribution",
    "Population",
    "Sample",
    "Central Limit Theorem"
  ];

  return topics.find(topic =>
    message.toLowerCase().includes(topic.toLowerCase())
  );
}

export async function ask(message) {

  try {

    if (!message || !message.trim()) {
      return "Please provide a statistics topic.";
    }

    const topic = extractTopic(message);

    if (!topic) {
      return "Topic not found in the statistics knowledge base.";
    }

    const decision = await complete([
      {
        role: "system",
        content: `
You are a tool selection agent.

Available tools:

1. searchStatisticsTopic
Use for explanations and definitions.

2. generateQuiz
Use for quizzes, tests, or practice questions.

Return only:
searchStatisticsTopic
or
generateQuiz
`
      },
      {
        role: "user",
        content: message
      }
    ]);

    const tool = decision.text.trim();

    if (tool === "generateQuiz") {
      return await generateQuiz(topic, 3);
    }

    return searchStatisticsTopic(topic);

  } catch (error) {

    return {
      error: error.message
    };

  }
}
