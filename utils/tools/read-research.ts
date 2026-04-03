import { tool } from "langchain";
import z from "zod";

const RESEARCHES_PATH = process.env.RESEARCH_PATH || "./researches"

export const readResearch = tool(
  async ({ filename }) => {
    try {
      const file = Bun.file(`${RESEARCHES_PATH}/${filename}`)
      const text = await file.text()
      return text
    } catch (error) {
      console.error("Error while reading research output", error)
      return error
    }
  },
  {
    name: "read_research",
    description: "Read a research output",
    schema: z.object({
      filename: z.string().describe("The filename of the research output"),
    })
  }
)