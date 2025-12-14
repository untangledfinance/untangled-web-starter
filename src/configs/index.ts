import {
  createProxyDecorator,
  createRequestCacheDecorator,
} from 'untangled-web/boot/decorators';
import { Configurations } from 'untangled-web/types';

/**
 * Overrides the global {@link Configurations}.
 */
export function overrideConfigs(): Partial<Configurations> {
  return {
    // Override configurations go here...
  };
}

export const EXTERNAL_CONFIG_FILES = Bun.env['X_CFG_FLS']?.split(',') ?? [];

export const DEFAULT_TOKEN_INFO_CACHE_TTL = 10_000; // 10s

export const ReqCache = createRequestCacheDecorator(() => Configs);
export const Proxy = createProxyDecorator(() => Configs);
