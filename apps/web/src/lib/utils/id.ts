/**
 * ID generation — ULID for time-sortable, lexicographically-orderable IDs.
 * ADR-020.
 *
 * For the MVP we use the `ulid` npm package. Post-MVP this matches the
 * Rust implementation byte-for-byte (cross-language contract test will
 * verify in a future milestone).
 */

import { ulid } from 'ulid';

export function newProjectId(): string {
  return ulid();
}

export function newActivityId(): string {
  return ulid();
}
