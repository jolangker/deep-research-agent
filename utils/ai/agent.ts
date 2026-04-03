import { createAgent } from "langchain"
import * as tools from "../tools"
import { nvidia } from "./providers"
import { SYSTEM_PROMPT } from "./prompts"
import { MemorySaver } from "@langchain/langgraph";

const checkpointer = new MemorySaver();

const agent = createAgent({
  model: nvidia("stepfun-ai/step-3.5-flash"),
  tools: Object.values(tools),
  systemPrompt: SYSTEM_PROMPT,
  checkpointer,
})

export {
  agent
}
