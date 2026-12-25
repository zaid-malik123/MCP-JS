import { Client } from "@prefecthq/fastmcp-ts/client"

export const client = await Client.connect("http://127.0.0.1:3000/mcp");

export const createTaskUsingMCP = async () => {
    await client.callTool('create-task', {
        title: "MCP Server in 1 hour",
        description: "Need to finish the MCP Server in 1 hour",
        status: "todo",
        priority: "medium",
    });
}