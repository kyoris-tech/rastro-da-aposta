import 'server-only';
import {
  CategoryListResponse,
  LegalRuleResponse,
  PlatformChannelListResponse,
} from '@rastro/contracts';
import { backendFetch } from '@/lib/http/backend-client';
import type { ReportCatalog } from './types';

const CATEGORIES_PATH = '/v1/categories';
const CURRENT_RULE_PATH = '/v1/legal-rules/current';
const PLATFORM_CHANNELS_PATH = '/v1/platform-channels';

async function fetchJson(path: string): Promise<unknown> {
  const response = await backendFetch(path);
  return response.ok ? response.json() : null;
}

export async function getReportCatalog(): Promise<ReportCatalog | null> {
  try {
    const [categoriesBody, ruleBody, channelsBody] = await Promise.all([
      fetchJson(CATEGORIES_PATH),
      fetchJson(CURRENT_RULE_PATH),
      fetchJson(PLATFORM_CHANNELS_PATH),
    ]);
    const categories = CategoryListResponse.safeParse(categoriesBody);
    if (!categories.success || categories.data.data.length === 0) {
      return null;
    }
    const rule = LegalRuleResponse.safeParse(ruleBody);
    const channels = PlatformChannelListResponse.safeParse(channelsBody);
    return {
      categories: categories.data.data,
      rule: rule.success ? rule.data : null,
      channels: channels.success ? channels.data.data : [],
    };
  } catch {
    return null;
  }
}
