export interface UserDeleter {
  readonly kind: 'admin' | 'user';
  readonly name: string;
}
