import * as p from '@clack/prompts'
import pc from "picocolors"
import { agent } from './utils/ai/agent'
import { HumanMessage } from '@langchain/core/messages'

while (true) {
  try {
    const input = await p.text({
      message: pc.cyan("You: "),
      placeholder: " "
    }) as string

    if (p.isCancel(input)) {
      console.log("Operation cancelled")
      process.exit(0)
    }

    const spinner = p.spinner()
    spinner.start()

    const stream = await agent.stream({
      messages: [new HumanMessage(input)],
    }, { 
      streamMode: "updates", 
      configurable: {
        thread_id: "1"
      }
    })

    for await (const chunk of stream) {
      const [step, content] = Object.entries(chunk)[0]
      const message = content.messages[content.messages.length - 1]

      if (message.response_metadata.finish_reason === "stop") {
        spinner.stop(message.content as string)
        break
      }

      if (step === "tools") continue


      message.contentBlocks.forEach((block) => {
        if (block.type === "tool_call") {
          const { name, args } = block
          const argsString = Object.keys(args)
          .map((key) => `${key}=${args[key]}`)
          .join(";")
          spinner.message(pc.gray(`tool: ${name}(${argsString})`))
        }
      })
    }

  } catch (error) {
    console.error("An error occurred: ", error)
    process.exit(1)
  }
}