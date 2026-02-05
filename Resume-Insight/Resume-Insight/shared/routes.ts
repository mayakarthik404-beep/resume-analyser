import { z } from 'zod';
import { insertAnalysisSchema, analyses } from './schema';

export const api = {
  analyze: {
    create: {
      method: 'POST' as const,
      path: '/api/analyze',
      input: z.object({ resumeText: z.string().min(10) }),
      responses: {
        200: z.custom<typeof analyses.$inferSelect>(),
        500: z.object({ message: z.string() })
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/analyze/:id',
      responses: {
        200: z.custom<typeof analyses.$inferSelect>(),
        404: z.object({ message: z.string() })
      },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
