import { projectResponse } from '@/lib/project-response.mjs';

export function GET(request) {
  return projectResponse(request);
}
