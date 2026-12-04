import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEVER, of } from 'rxjs';
import { DashboardRepository } from '../../data/dashboard.repository';
import { Overview } from './overview';

const SUMMARY = {
  revenue: [
    { amount: 23000, currency: 'SYP' },
    { amount: 7, currency: 'USD' },
  ],
  pendingPlaceCount: 73,
  placeCount: 3000,
  newPlaceCount: 20,
  userCount: 173000,
  newUserCount: 320,
};

describe('Overview', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: DashboardRepository,
          useValue: {
            getSummary: () => of(SUMMARY),
            getActionItems: () => of([{ id: 'a', label: 'مراجعة', count: 12, tone: 'error' }]),
            getRecentPlaces: () => of([]),
            getRevenueSeries: () =>
              of([
                { name: 'ليرة سورية', points: [{ label: 'Jan', value: 300 }] },
                { name: 'دولار', points: [{ label: 'Jan', value: 7 }] },
              ]),
            getGrowthSeries: () => of([{ name: 'الشركات', points: [{ label: 'Mon', value: 5 }] }]),
          },
        },
      ],
    });
  });

  it('renders the page title and the summary values', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent;
    expect(text).toContain('نظرة عامة');
    expect(text).toContain('23,000 ل.س');
    expect(text).toContain('7 $');
    expect(text).toContain('مراجعة');
  });

  it('draws one revenue line per currency', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      revenueChart: () => {
        series: { name: string; data: number[] }[];
        xaxis: { categories: string[] };
      };
    };
    const chart = component.revenueChart();

    expect(chart.series).toEqual([
      { name: 'ليرة سورية', data: [300] },
      { name: 'دولار', data: [7] },
    ]);
    expect(chart.xaxis.categories).toEqual(['Jan']);
  });

  it('draws the growth chart the way the design does', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      growthChart: () => {
        chart: { type: string };
        stroke: { curve: string };
        markers: { size: number };
        yaxis: { min: number };
      };
    };
    const chart = component.growthChart();

    expect(chart.chart.type).toBe('area');
    expect(chart.stroke.curve).toBe('straight');
    expect(chart.markers.size).toBeGreaterThan(0);
    expect(chart.yaxis.min).toBe(0);
  });
});

describe('Overview while loading', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        {
          provide: DashboardRepository,
          useValue: {
            getSummary: () => NEVER,
            getActionItems: () => NEVER,
            getRecentPlaces: () => NEVER,
            getRevenueSeries: () => NEVER,
            getGrowthSeries: () => NEVER,
          },
        },
      ],
    });
  });

  it('draws placeholders for the stat cards, the charts and the panels', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-skeleton').length).toBeGreaterThan(0);
    expect(fixture.nativeElement.querySelector('tbody[app-table-skeleton]')).toBeTruthy();
  });

  it('keeps each chart card the same height while its chart loads', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      growthChart: () => { chart: { height: number; parentHeightOffset: number } };
      revenueChart: () => { chart: { height: number; parentHeightOffset: number } };
    };
    const placeholderHeights = Array.from(
      fixture.nativeElement.querySelectorAll(
        'app-chart-panel app-skeleton',
      ) as NodeListOf<HTMLElement>,
      (placeholder) => placeholder.style.height,
    );

    const spaceTakenBy = ({ chart }: { chart: { height: number; parentHeightOffset: number } }) =>
      `${chart.height + chart.parentHeightOffset}px`;

    expect(placeholderHeights).toEqual([
      spaceTakenBy(component.growthChart()),
      spaceTakenBy(component.revenueChart()),
    ]);
  });

  it('keeps the page title while the data loads', () => {
    const fixture = TestBed.createComponent(Overview);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('نظرة عامة');
  });
});
