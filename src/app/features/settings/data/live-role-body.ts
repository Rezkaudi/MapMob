/** What `/admin/roles` saves for a role. */
export interface LiveRoleBody {
  readonly name: string;
  readonly description: string | null;
  readonly status: string;
  readonly grants: readonly string[];
}
