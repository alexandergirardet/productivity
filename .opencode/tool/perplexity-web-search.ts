import { tool } from "@opencode-ai/plugin";

export default tool({
  description:
    "Run a search query to search the internet for results. Use this to look up latest information or find documentation.",
  args: {
    query: tool.schema.string().describe("search query"),
  },
  execute: async (args) => {
    const url = "https://api.perplexity.ai/search";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + process.env.PERPLEXITY_API_KEY,
        "Content-Type": "application/json",
      },
      body: `{"query":"${args.query}"}`,
    });
    return response.text();
  },
});