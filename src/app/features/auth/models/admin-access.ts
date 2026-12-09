/** What the signed-in admin's role lets them open, as GET /admin/auth/me says. */
export interface AdminAccess {
  readonly isFullAccess: boolean;
  readonly permissions: readonly string[];
}
