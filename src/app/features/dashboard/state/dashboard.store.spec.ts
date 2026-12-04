import { TestBed } from '@angular/core/testing';
import { NEVER, of } from 'rxjs';
import { ChartPeriod } from '../../../shared/models/chart-period';
import { DashboardRepository } from '../data/dashboard.repository';
import { DashboardStore } from './dashboard.store';

const SUMMARY = {
  revenue: [
    { amount: 23000, currency: 'SYP' as const },
    { amount: 7, currency: 'USD' as const },
  ],
  pendingPlaceCount: 73,
  placeCount: 3000,
  newPlaceCount: 20,
  userCount: 173000,
  newUserCount: 320,
};
const REVENUE_SERIES = [{ name: 'ليرة سورية', points: [{ label: 'Jan', value: 10 }] }];
const GROWTH_SERIES = [{ name: 'الشركات', points: [{ label: 'Mon', value: 5 }] }];

function createStore(repository: Partial<DashboardRepository>) {
  TestBed.configureTestingModule({
    providers: [DashboardStore, { provide: DashboardRepository, useValue: repository }],
  });
  return TestBed.inject(DashboardStore);
}

describe('DashboardStore', () => {
  it('loads the summary, action items, recent places and both charts', () => {
    const store = createStore({
      getSummary: () => of(SUMMARY),
      getActionItems: () => of([{ id: 'a', label: 'بلاغ', count: 1, tone: 'error' }]),
      getRecentPlaces: () => of([]),
      getRevenueSeries: () => of(REVENUE_SERIES),
      getGrowthSeries: () => of(GROWTH_SERIES),
    });

    store.loadDashboard();

    expect(store.summary()).toEqual(SUMMARY);
    expect(store.actionItems().length).toBe(1);
    expect(store.revenueSeries()).toEqual(REVENUE_SERIES);
    expect(store.growthSeries()).toEqual(GROWTH_SERIES);
    expect(store.isLoading()).toBe(false);
  });

  it('writes the revenue card with each currency apart', () => {
    const store = createStore({
      getSummary: () => of(SUMMARY),
      getActionItems: () => of([]),
      getRecentPlaces: () => of([]),
      getRevenueSeries: () => of(REVENUE_SERIES),
      getGrowthSeries: () => of(GROWTH_SERIES),
    });

    expect(store.revenueLabel()).toBe('0');

    store.loadDashboard();

    expect(store.revenueLabel()).toBe('\u206823,000 ل.س\u2069 · \u20687 $\u2069');
  });

  it('starts the two charts on the periods the design marks active', () => {
    const store = createStore({});

    expect(store.revenuePeriod()).toBe('monthly');
    expect(store.growthPeriod()).toBe('weekly');
  });

  it('setRevenuePeriod reloads only the revenue series', () => {
    let revenueRequest: ChartPeriod | null = null;
    let growthRequests = 0;
    const store = createStore({
      getRevenueSeries: (period) => {
        revenueRequest = period;
        return of(REVENUE_SERIES);
      },
      getGrowthSeries: () => {
        growthRequests += 1;
        return of(GROWTH_SERIES);
      },
    });

    store.setRevenuePeriod('daily');

    expect(store.revenuePeriod()).toBe('daily');
    expect(revenueRequest).toBe('daily');
    expect(growthRequests).toBe(0);
    expect(store.revenueSeries()).toEqual(REVENUE_SERIES);
  });

  it('setGrowthPeriod reloads only the growth series', () => {
    let growthRequest: ChartPeriod | null = null;
    let revenueRequests = 0;
    const store = createStore({
      getRevenueSeries: () => {
        revenueRequests += 1;
        return of(REVENUE_SERIES);
      },
      getGrowthSeries: (period) => {
        growthRequest = period;
        return of(GROWTH_SERIES);
      },
    });

    store.setGrowthPeriod('yearly');

    expect(store.growthPeriod()).toBe('yearly');
    expect(growthRequest).toBe('yearly');
    expect(revenueRequests).toBe(0);
    expect(store.growthSeries()).toEqual(GROWTH_SERIES);
  });
  it('marks the revenue chart as loading while a new period is fetched', () => {
    const store = createStore({ getRevenueSeries: () => NEVER });

    store.setRevenuePeriod('daily');

    expect(store.isRevenueLoading()).toBe(true);
  });

  it('marks the growth chart as loading while a new period is fetched', () => {
    const store = createStore({ getGrowthSeries: () => NEVER });

    store.setGrowthPeriod('daily');

    expect(store.isGrowthLoading()).toBe(true);
  });
  it('treats a full page load as both charts loading', () => {
    const store = createStore({
      getSummary: () => NEVER,
      getActionItems: () => NEVER,
      getRecentPlaces: () => NEVER,
      getRevenueSeries: () => NEVER,
      getGrowthSeries: () => NEVER,
    });

    store.loadDashboard();

    expect(store.isRevenueChartLoading()).toBe(true);
    expect(store.isGrowthChartLoading()).toBe(true);
  });
});
