import { ChatOpenAI } from '@langchain/openai'

const nvidia = (model: string) => {
  return new ChatOpenAI({
    model,
    configuration: {
      baseURL: "https://integrate.api.nvidia.com/v1",
      apiKey: process.env.NVIDIA_API_KEY,
    },
    temperature: 0,
  })
}

export {
  nvidia
}