# Deep Research Agent

An interactive AI-powered research assistant that performs iterative investigations and saves comprehensive research reports to your local filesystem. This agent combines web search capabilities with intelligent synthesis to create well-structured research archives.

## Features

- **Interactive CLI**: Real-time chat interface with status updates
- **Web Search**: Iterative search with up to 5 cycles to triangulate facts
- **Research Archive**: Automatically saves reports in organized library
- **Smart Reuse**: Checks existing archives to avoid redundant research
- **Structured Output**: Reports include Executive Summary, Methodology, Detailed Findings, and Bibliography

## Prerequisites

- [Bun](https://bun.sh) runtime (v1.1.27+)
- API keys:
  - NVIDIA API key
  - Tavily API key (for web search)

## Installation

```bash
bun install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your API keys:
```env
NVIDIA_API_KEY=your-nvidia-api-key
TAVILY_API_KEY=your-tavily-api-key
RESEARCH_PATH=./researches
```

## Usage

Run the agent:

```bash
bun run index.ts
```

The agent will prompt you for research topics. Example interactions:

- "Research quantum computing trends in 2026"
- "Analyze the current state of renewable energy storage"
- "What are the latest developments in mRNA vaccine technology?"

## Output

Research reports are saved as Markdown files with kebab-case naming:
`[topic]-[yyyy-mm-dd].md`

Each report includes:
- Executive Summary
- Methodology
- Detailed Findings
- Bibliography with source URLs

## Project Structure

```
├── index.ts              # Main CLI entry point
├── utils/
│   ├── ai/
│   │   ├── agent.ts      # LangChain agent configuration
│   │   ├── providers.ts  # AI model providers
│   │   └── prompts.ts    # System prompt and instructions
│   └── tools/
│       ├── web-search.ts     # Web search tool
│       ├── save-research.ts  # Save research tool
│       ├── list-research.ts  # List saved research
│       └── read-research.ts  # Read existing research
├── researches/           # Saved research reports
└── .env                  # API keys configuration
```

## Technical Details

- **Runtime**: Bun with TypeScript support
- **Framework**: LangChain + LangGraph
- **Models**: NVIDIA's step-3.5-flash via OpenRouter
- **Search**: Tavily API for web search
- **Storage**: Local filesystem (Markdown files)

## How It Works

1. **Inventory Check**: Lists existing research to avoid duplication
2. **Planning**: Breaks complex topics into 3-5 sub-queries
3. **Iterative Search**: Performs up to 5 search cycles, triangulating facts across sources
4. **Synthesis**: Compiles findings into structured reports
5. **Archive**: Saves reports with standardized filenames

## Limitations

- Maximum 5 search iterations per research task
- Maximum 6 primary research tracks
- Requires active internet connection for web searches
- Dependent on third-party API rate limits

## License

MIT