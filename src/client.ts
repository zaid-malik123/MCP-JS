import { Client } from "@prefecthq/fastmcp-ts/client"

const connectToMcpServer = async () => {

    const client = await Client.connect("http://127.0.0.1:3000/mcp");

    console.log("Connected to MCP server");

}

connectToMcpServer().catch((error) => {
    console.error("Error connecting to MCP server:", error);
});