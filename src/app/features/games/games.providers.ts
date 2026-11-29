import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { GameHttpRepository } from './data/game-http.repository';
import { GameRepository } from './data/game.repository';

export function provideGamesFeature(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: GameRepository, useClass: GameHttpRepository },
  ]);
}
