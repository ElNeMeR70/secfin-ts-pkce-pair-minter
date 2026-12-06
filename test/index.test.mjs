import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-pkce-pair-minter', () => {
  const p = mod.mintPkce(); assert.ok(p.verifier.length >= 43 && p.challenge.length === 43);
});
