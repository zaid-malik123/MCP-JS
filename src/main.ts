import { MemorySaver } from "@langchain/langgraph";
import { MCPAdapter } from "@langchain/mcp-adapters";
import { createAgent } from "langchain";
import { HumanMessage } from "@langchain/core/messages";
import { stdin as input, stdout as output } from "node:process";
import readline from "node:readline/promises";
import "dotenv/config";

const main = async () => {
  const rl = readline.createInterface({ input, output });

  try {
    const adapter = new MCPAdapter({
      servers: {
        tasks: {
          url: "http://127.0.0.1:3000/mcp",
          transport: "http",
        },
      },
    });

    const tools = await adapter.getTools();

    const agent = await createAgent({
      model: "google-genai:gemini-2.5-flash",
      tools,
      systemPrompt:
        "You are a helpful assistant that can perform tasks using the tools provided.",
      checkpointer: new MemorySaver(),
    });

    const config = {
  configurable: {
    thread_id: Math.random().toString(36).slice(2, 9)
  }
};

    while (true) {
      const question = await rl.question(
        "Ask a question (type 'exit' to quit): ",
      );

      if (question.trim().toLowerCase() === "exit") {
        break;
      }

      const res = await agent.invoke(
        {
          messages: [new HumanMessage(question)],
        },
        config,
      );

      const messages = res.messages;
      const lastMessage = messages[messages.length - 1];

      console.log("Agent:", lastMessage.content);
    }
  } catch (error) {
    console.error("Error:", error);
  } finally {
    rl.close();
  }
};

main();
