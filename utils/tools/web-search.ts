import { TavilySearchAPIRetriever } from "@langchain/community/retrievers/tavily_search_api";
import { z } from 'zod'
import { tool } from "langchain"

const retriever = new TavilySearchAPIRetriever({
  k: 3,
});

export const webSearch = tool(
  async ({ query }) => {
    const result = await retriever.invoke(query)
    return JSON.stringify(result)
  },
  {
    name: "web_search",
    description: "Conduct a web search for researching.",
    schema: z.object({
      query: z.string().describe("Query for searching.")
    })
  }
)