import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, Logger } from '@nestjs/common';
import type { Cache } from 'cache-manager';

@Injectable()
export class CacheService {
  private readonly logger = new Logger(CacheService.name);

  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  async getOrSet<T>(key: string, value: T, ttl?: number) {
    const cachedValue = await this.cacheManager.get<T>(key);
    if (cachedValue) {
      this.logger.debug(`Cache hit for key: ${key}`);
      return cachedValue;
    }

    this.logger.debug(`Cache miss for key: ${key}`);
    await this.cacheManager.set(key, value, ttl);

    return value;
  }

  async getOrSetDynamically<T>(
    key: string,
    fn: () => Promise<T>,
    ttl?: number
  ) {
    const cachedValue = await this.cacheManager.get<T>(key);
    if (cachedValue) {
      this.logger.debug(`Cache hit for key: ${key}`);
      return cachedValue;
    }

    this.logger.debug(`Cache miss for key: ${key}`);
    const value = await fn();
    await this.cacheManager.set(key, value, ttl);

    return value;
  }

  async revalidate<T>(key: string, fn: () => Promise<T>, ttl?: number) {
    const value = await fn();
    await this.cacheManager.set(key, value, ttl);

    return value;
  }
}
