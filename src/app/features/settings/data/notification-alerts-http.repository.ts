import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { NotificationAlert } from '../models/notification-alert';
import { NotificationAlertKind, isNotificationAlertKind } from '../models/notification-alert-kind';
import { LiveNotificationAlert } from './live-notification-alert';
import { NotificationAlertsRepository } from './notification-alerts.repository';

@Injectable()
export class NotificationAlertsHttpRepository implements NotificationAlertsRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly alertsUrl = `${inject(API_BASE_URL)}/admin/settings/notifications`;

  /** The server still lists "place-awaiting-approval", which the new design dropped. */
  getAlerts(): Observable<readonly NotificationAlert[]> {
    return this.httpClient
      .get<readonly LiveNotificationAlert[]>(this.alertsUrl)
      .pipe(
        map((alerts) =>
          alerts.filter((alert): alert is NotificationAlert => isNotificationAlertKind(alert.kind)),
        ),
      );
  }

  /** The server answers only that it saved, so the new state is the one sent. */
  setAlertEnabled(kind: NotificationAlertKind, isEnabled: boolean): Observable<NotificationAlert> {
    return this.httpClient
      .put(`${this.alertsUrl}/${kind}`, { isEnabled })
      .pipe(map(() => ({ kind, isEnabled })));
  }
}
