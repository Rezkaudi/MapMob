import { inject } from '@angular/core';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
import { lastValueFrom } from 'rxjs';
import { SocialPlatformRepository } from '../data/social-platform.repository';
import { SocialPlatform } from '../models/social-platform';
import { SocialPlatformDraft } from '../models/social-platform-draft';

interface SocialPlatformsState {
  readonly platforms: readonly SocialPlatform[];
  readonly isLoaded: boolean;
  readonly isCreating: boolean;
  readonly createError: string | null;
}

const initialState: SocialPlatformsState = {
  platforms: [],
  isLoaded: false,
  isCreating: false,
  createError: null,
};

/** The shared list of social platforms the place form and the contact page pick from. */
export const SocialPlatformsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, repository = inject(SocialPlatformRepository)) => ({
    /** A failed load leaves the list empty; the next form that opens tries again. */
    load(): void {
      if (store.isLoaded()) {
        return;
      }
      repository.getPlatforms().subscribe({
        next: (platforms) => patchState(store, { platforms, isLoaded: true }),
        error: () => patchState(store, { platforms: [], isLoaded: false }),
      });
    },
    /** Resolves the new platform, or `null` when the save failed and `createError` says why. */
    async create(draft: SocialPlatformDraft): Promise<SocialPlatform | null> {
      patchState(store, { isCreating: true, createError: null });
      try {
        const platform = await lastValueFrom(repository.createPlatform(draft));
        patchState(store, { platforms: [...store.platforms(), platform] });
        return platform;
      } catch (error) {
        patchState(store, { createError: (error as Error).message });
        return null;
      } finally {
        patchState(store, { isCreating: false });
      }
    },
    clearCreateError(): void {
      patchState(store, { createError: null });
    },
  })),
);
