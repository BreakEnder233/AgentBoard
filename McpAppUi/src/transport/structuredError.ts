import type { StructuredApiError } from '../types';

export function createStructuredApiError(
  message: string,
  extra?: Record<string, unknown> | null,
  status?: number
): StructuredApiError {
  const err = new Error(message) as StructuredApiError;
  if (typeof status === 'number') {
    err.status = status;
  }
  if (!extra) {
    return err;
  }
  const details = (extra.details && typeof extra.details === 'object'
    ? extra.details
    : undefined) as Record<string, unknown> | undefined;
  if (typeof extra.code === 'string' && extra.code.trim()) {
    err.code = extra.code.trim();
  }
  if (typeof extra.actualSourceSha256 === 'string' && extra.actualSourceSha256.trim()) {
    err.actualSourceSha256 = extra.actualSourceSha256.trim();
  }
  if (typeof extra.taskId === 'number') err.taskId = extra.taskId;
  else if (typeof details?.taskId === 'number') err.taskId = details.taskId;
  if (typeof extra.expectedRevision === 'number') err.expectedRevision = extra.expectedRevision;
  else if (typeof details?.expectedRevision === 'number') err.expectedRevision = details.expectedRevision;
  if (typeof extra.currentRevision === 'number') err.currentRevision = extra.currentRevision;
  else if (typeof details?.currentRevision === 'number') err.currentRevision = details.currentRevision;
  if (typeof extra.lastReason === 'string') err.lastReason = extra.lastReason;
  if (typeof extra.retryable === 'boolean') err.retryable = extra.retryable;
  else if (typeof details?.retryable === 'boolean') err.retryable = details.retryable;
  if (typeof extra.checkpointId === 'string') err.checkpointId = extra.checkpointId;
  else if (typeof details?.checkpointId === 'string') err.checkpointId = details.checkpointId;
  if (typeof extra.expectedFingerprint === 'string') err.expectedFingerprint = extra.expectedFingerprint;
  else if (typeof details?.expectedFingerprint === 'string') err.expectedFingerprint = details.expectedFingerprint;
  if (typeof extra.currentFingerprint === 'string') err.currentFingerprint = extra.currentFingerprint;
  else if (typeof details?.currentFingerprint === 'string') err.currentFingerprint = details.currentFingerprint;
  const rawDiverged = Array.isArray(extra.divergedFiles)
    ? extra.divergedFiles
    : Array.isArray(details?.divergedFiles)
      ? details.divergedFiles
      : undefined;
  if (rawDiverged) {
    err.divergedFiles = rawDiverged.map(String);
  }
  if (details) {
    err.details = details;
  }
  return err;
}
