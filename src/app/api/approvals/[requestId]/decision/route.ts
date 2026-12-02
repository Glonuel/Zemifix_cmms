import { NextRequest, NextResponse } from 'next/server';
import { submitApprovalDecision } from '@/src/lib/services/approvalService';

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ requestId: string }> }
) {
  try {
    const { requestId } = await params;

    if (!requestId) {
      return NextResponse.json(
        { error: 'Approval request ID is required.' },
        { status: 400 }
      );
    }

    let body: any;

    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'A valid JSON request body is required.' },
        { status: 400 }
      );
    }

    const { stepId, action, rejectionReason } = body ?? {};

    if (typeof stepId !== 'string' || !stepId.trim()) {
      return NextResponse.json(
        { error: 'A valid approval step ID is required.' },
        { status: 400 }
      );
    }

    if (action !== 'APPROVED' && action !== 'REJECTED') {
      return NextResponse.json(
        { error: 'Action must be APPROVED or REJECTED.' },
        { status: 400 }
      );
    }

    if (
      action === 'REJECTED' &&
      (typeof rejectionReason !== 'string' || !rejectionReason.trim())
    ) {
      return NextResponse.json(
        { error: 'A rejection reason is required.' },
        { status: 400 }
      );
    }

    const result = await submitApprovalDecision(req, {
      requestId,
      stepId,
      action,
      ...(action === 'REJECTED'
        ? { rejectionReason: rejectionReason.trim() }
        : {}),
    });

    return NextResponse.json(result);
  } catch (err: any) {
    const message = err?.message ?? 'Failed to submit approval decision';

    let status = 400;

    if (message.startsWith('UNAUTHORIZED')) {
      status = 401;
    } else if (message.startsWith('INSUFFICIENT_APPROVAL_AUTHORITY')) {
      status = 403;
    } else if (
      message.startsWith('FINALIZED_REQUEST') ||
      message.startsWith('INVALID_STEP') ||
      message.startsWith('STALE_APPROVAL_REQUEST') ||
      message.startsWith('TRANSITION_FAILED')
    ) {
      status = 409;
    }

    return NextResponse.json({ error: message }, { status });
  }
}
