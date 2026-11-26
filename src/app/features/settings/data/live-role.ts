/** One role of `/admin/roles`. Permissions are written like `places.view`. */
export interface LiveRole {
  readonly id: number | string;
  readonly name: string;
  readonly description: string | null;
  readonly status: string;
  readonly isFullAccess: boolean;
  readonly grants: readonly string[];
  readonly users_count: number;
}
