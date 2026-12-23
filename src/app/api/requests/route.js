import { handleIntake } from '@/lib/intake.mjs';

export function GET(request) {
  return handleIntake(request, process.env);
}

export function POST(request) {
  return handleIntake(request, process.env);
}
