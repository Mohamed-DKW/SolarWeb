import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Request, Response } from 'express';
import { OfferError } from '../services/offerService.js';
import { errorHandler } from './errorHandler.js';

// The roof minimum is validated first, so OfferError cannot be reached through the endpoint
test('maps OfferError to 422', () => {
  let status = 0;
  const res = {
    status(code: number) {
      status = code;
      return this;
    },
    json() {
      return this;
    },
  } as unknown as Response;

  errorHandler(new OfferError('No panel fits'), {} as Request, res, () => {});
  assert.equal(status, 422);
});
