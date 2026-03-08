/**
 * ZenoAI Core - Main Entry Point
 * 
 * Open source platform for AI Agent tools
 */

// Tool interface - the foundation of ZenoAI
export interface Tool<TInput = any, TOutput = any> {
  name: string;
  description: string;
  execute: (input: TInput) => Promise<TOutput>;
}

// Tool registry for managing available tools
export class ToolRegistry {
  private tools: Map<string, Tool> = new Map();

  register(tool: Tool): void {
    this.tools.set(tool.name, tool);
  }

  get(name: string): Tool | undefined {
    return this.tools.get(name);
  }

  list(): Tool[] {
    return Array.from(this.tools.values());
  }
}

// Base context interface for agents
export interface AgentContext {
  workspace: string;
  memory?: Map<string, any>;
  tools: ToolRegistry;
}

// Create default tool registry with built-in tools
export function createDefaultRegistry(): ToolRegistry {
  const registry = new ToolRegistry();
  // TODO: Register built-in tools here
  return registry;
}

// Version info
export const VERSION = '0.1.0';

console.log(`🎯 ZenoAI Core v${VERSION} initialized`);
