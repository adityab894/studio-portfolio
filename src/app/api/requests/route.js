import { handleIntake } from '@/lib/intake.mjs';

export function GET(request) {
  return handleIntake(request, process.env);
}

export function POST(request) {
  return handleIntake(request, {
    FORMSPREE_FORM_ID: process.env.FORMSPREE_FORM_ID || 'mljnoaao',
  });
}
