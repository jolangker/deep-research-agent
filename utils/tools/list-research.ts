import { tool } from "langchain";
import { readdir } from "node:fs/promises"
import z from "zod";

const RESEARCHES_PATH = process.env.RESEARCH_PATH || "./researches"

export const listResearch = tool(
  async () => {
    try {
      const files = await readdir(RESEARCHES_PATH)
      return JSON.stringify(files, null, 2)
    } catch (error) {
      console.error("Error while reading research folder", error)
      return error
    }
  },
  {
    name: "list_research",
    description: "List of researches",
    schema: z.object({})
  }
)