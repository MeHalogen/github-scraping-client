import { describe, it, expect } from 'vitest';
import { scrapeRepo } from '../src/index.js';

describe('github-scraping-client', () => {
  it('should enforce parameters requirement', async () => {
    await expect(scrapeRepo('', '')).rejects.toThrow('Owner and repo parameters are required');
  });
});