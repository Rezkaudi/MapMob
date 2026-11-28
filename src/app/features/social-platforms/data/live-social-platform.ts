export interface LiveSocialPlatform {
  readonly id: number | string;
  readonly key: string;
  readonly name: string;
  readonly englishName?: string | null;
  readonly iconUrl: string;
}
