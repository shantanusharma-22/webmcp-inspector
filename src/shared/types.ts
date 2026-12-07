export type WebMcpControlKind = "snapshot" | "query" | "act";

export interface WebMcpActionNode {
  id: string;
  name: string;
  kind: WebMcpControlKind;
  description?: string;
  inputSchema?: Record<string, unknown>;
}

export interface WebMcpCallRecord {
  id: string;
  actionName: string;
  params: unknown;
  result?: unknown;
  error?: string;
  durationMs: number;
  timestamp: string;
}
