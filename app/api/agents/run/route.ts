import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { agentType, input, projectId } = body;

    if (!agentType) {
      return NextResponse.json({ error: 'agentType is required' }, { status: 400 });
    }

    const runId = `run-${Date.now()}`;

    return NextResponse.json({
      runId,
      agentType,
      projectId: projectId || 'unknown',
      status: 'running',
      input,
      output: null,
      message: 'Agent run initiated. Poll for results.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const runId = searchParams.get('runId');

  if (!runId) {
    return NextResponse.json({ error: 'runId is required' }, { status: 400 });
  }

  return NextResponse.json({
    runId,
    status: 'completed',
    output: { message: 'Agent execution completed (demo)' },
    startedAt: new Date(Date.now() - 5000).toISOString(),
    finishedAt: new Date().toISOString(),
  });
}
