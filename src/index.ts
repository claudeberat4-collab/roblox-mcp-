
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "roblox-mcp",
    version: "1.0.0"
  });

  server.registerTool(
    "ping",
    {
      description: "Test the Roblox MCP server connection",
      inputSchema: {}
    },
    async () => ({
      content: [{
        type: "text",
        text: "Roblox MCP server is online!"
      }]
    })
  );

  server.registerTool(
    "get_roblox_status",
    {
      description: "Check whether the Roblox bridge is configured",
      inputSchema: {}
    },
    async () => ({
      content: [{
        type: "text",
        text: "MCP server is online. Roblox executor bridge is not connected yet."
      }]
    })
  );

  server.registerTool(
    "echo",
    {
      description: "Send a test message to Roblox MCP",
      inputSchema: {
        message: z.string().max(500)
      }
    },
    async ({ message }) => ({
      content: [{
        type: "text",
        text: `Message received: ${message}`
      }]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  async fetch(request: Request, env: unknown, ctx: ExecutionContext) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        server: "roblox-mcp"
      });
    }

    return handler(request, env, ctx);
  }
};
