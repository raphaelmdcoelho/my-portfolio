import type { Localized } from '../i18n/utils';

export interface McpServer {
  id: string;
  name: string;
  description: Localized;
  repoUrl: string;
}

export const mcpServers: McpServer[] = [];
