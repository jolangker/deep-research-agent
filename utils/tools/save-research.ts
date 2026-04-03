import { tool } from "langchain";
import Bun from "bun"
import z from "zod";

const RESEARCHES_PATH = process.env.RESEARCH_PATH || "./researches"

export const saveResearch = tool(
  async ({ filename, content }) => {
    try {
      await Bun.write(`${RESEARCHES_PATH}/${filename}`, content)
      return `Research saved to ${RESEARCHES_PATH}/${filename}`
    } catch (error) {
      console.error("Error while saving research", error)
      return error
    }
  },
  {
    name: "save_research",
    description: "Save a research result to disk with markdown",
    schema: z.object({
      filename: z.string().describe("The filename of the research output. should ending with .md"),
      content: z.string().describe("The research output content in markdown format")
    })
  }
)