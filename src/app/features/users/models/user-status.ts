import { ActivationStatus } from '../../../shared/models/activation-status';

/** The server keeps deleted accounts, so the list can show them next to live ones. */
export type UserStatus = ActivationStatus | 'deleted';
