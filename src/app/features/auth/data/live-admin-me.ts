/** The part of GET /admin/auth/me that says what the admin may open. */
export interface LiveAdminMe {
  readonly role: { readonly isFullAccess: boolean } | null;
  readonly permissions: readonly string[] | null;
}
