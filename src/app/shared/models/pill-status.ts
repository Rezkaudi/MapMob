import { ActivationStatus } from './activation-status';

/** Users can also be deleted; other lists only use the two activation states. */
export type PillStatus = ActivationStatus | 'deleted';
