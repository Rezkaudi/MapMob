import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { ChartPeriod } from '../../../shared/models/chart-period';
import { ChartSeries } from '../../../shared/models/chart-series';
import { ActionItem } from '../models/action-item';
import { DashboardSummary } from '../models/dashboard-summary';
import { PlaceStatus, RecentPlace } from '../models/recent-place';
import { LiveChartSeries } from '../../../shared/data/live-chart-series';
import { toChartSeries } from '../../../shared/data/to-chart-series';
import { LiveCurrencyChartSeries } from '../../../shared/data/live-currency-chart-series';
import { toCurrencyChartSeries } from '../../../shared/data/to-currency-chart-series';
import { Money } from '../../../shared/money/money';
import { toCurrencyCode } from '../../../shared/money/to-currency-code';
import { DashboardRepository } from './dashboard.repository';
import { LiveActionItem, LiveDashboardSummary, LiveRecentPlace } from './live-dashboard-response';

const PLACES_SERIES_KEY = 'places';

@Injectable()
export class DashboardHttpRepository implements DashboardRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly dashboardUrl = `${inject(API_BASE_URL)}/admin/dashboard`;

  getSummary(): Observable<DashboardSummary> {
    return this.httpClient
      .get<LiveEnvelope<LiveDashboardSummary>>(`${this.dashboardUrl}/summary`)
      .pipe(map(({ data }) => ({ ...data, revenue: data.revenue.map(toMoney) })));
  }

  getActionItems(): Observable<readonly ActionItem[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveActionItem[]>>(`${this.dashboardUrl}/action-items`)
      .pipe(map(({ data }) => data));
  }

  getRecentPlaces(): Observable<readonly RecentPlace[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveRecentPlace[]>>(`${this.dashboardUrl}/recent-places`)
      .pipe(map(({ data }) => data.map(toRecentPlace)));
  }

  getRevenueSeries(period: ChartPeriod): Observable<readonly ChartSeries[]> {
    return this.httpClient
      .get<LiveEnvelope<LiveCurrencyChartSeries>>(`${this.dashboardUrl}/revenue`, {
        params: { period },
      })
      .pipe(map(({ data }) => toCurrencyChartSeries(data, period)));
  }

  getGrowthSeries(period: ChartPeriod): Observable<readonly ChartSeries[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveChartSeries[]>>(`${this.dashboardUrl}/growth`, {
        params: { period },
      })
      .pipe(map(({ data }) => placesFirst(data).map((series) => toChartSeries(series, period))));
  }
}

function toMoney(revenue: LiveDashboardSummary['revenue'][number]): Money {
  return { amount: revenue.amount, currency: toCurrencyCode(revenue.currency) };
}

// The server keeps a suspended place as "inactive".
function toPlaceStatus(liveStatus: string): PlaceStatus {
  return liveStatus === 'active' || liveStatus === 'pending' ? liveStatus : 'suspended';
}

function toRecentPlace(place: LiveRecentPlace): RecentPlace {
  return {
    id: place.id,
    name: place.name,
    category: place.category?.name ?? '',
    city: place.governorate?.name ?? '',
    rating: place.rating,
    status: toPlaceStatus(place.status),
    joinedAt: place.createdAt,
    logoUrl: place.logoUrl,
  };
}

function placesFirst(series: readonly LiveChartSeries[]): readonly LiveChartSeries[] {
  return [...series].sort(
    (first, second) =>
      Number(second.key === PLACES_SERIES_KEY) - Number(first.key === PLACES_SERIES_KEY),
  );
}
