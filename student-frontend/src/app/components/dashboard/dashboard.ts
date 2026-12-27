import {
  Component,
  OnInit,
  inject,
  signal,
  computed,
  DestroyRef
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { finalize, forkJoin } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { StudentService } from '../../services/student';

import {
  DashboardResponse,
  Student
} from '../../models/student';

interface CourseSegment {
  course: string;
  count: number;
  percentage: number;
  color: string;
  offset: number;
  length: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  private readonly service = inject(StudentService);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = signal(false);
  readonly error = signal('');

  readonly statistics = signal<DashboardResponse>({
    totalStudents: 0,
    totalCourses: 0,
    averageAge: 0,
    courseDistribution: {},
    ageDistribution: {}
  });

  readonly recentStudents = signal<Student[]>([]);

  readonly activeCourse = signal<string | null>(null);
  readonly activeAge = signal<string | null>(null);

  readonly lastUpdated = signal<Date | null>(null);

  private readonly courseColors: Record<string, string> = {
    'Computer Science': '#7c3aed',
    'Information Technology': '#a78bfa',
    'Electronics': '#60a5fa',
    'Electrical Engineering': '#ec4899',
    'Mechanical Engineering': '#f59e0b',
    'Civil Engineering': '#14b8a6'
  };

  private readonly fallbackColors = [
    '#7c3aed',
    '#a78bfa',
    '#60a5fa',
    '#ec4899',
    '#f59e0b',
    '#14b8a6'
  ];

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set('');
    this.activeCourse.set(null);
    this.activeAge.set(null);

    forkJoin({
      statistics: this.service.getDashboardStatistics(),
      students: this.service.getStudents()
    })
    .pipe(
      takeUntilDestroyed(this.destroyRef),
      finalize(() => this.loading.set(false))
    )
    .subscribe({
      next: ({ statistics, students }) => {

        this.statistics.set(statistics);

        this.recentStudents.set(
          [...students]
            .sort((a, b) => b.id - a.id)
            .slice(0, 5)
        );

        this.lastUpdated.set(new Date());
      },

      error: error => {

        this.error.set(
          this.service.getErrorMessage(error)
        );
      }
    });
  }

  readonly courseSegments = computed<CourseSegment[]>(() => {

    const statistics = this.statistics();
    const total = statistics.totalStudents;

    if (total === 0) {
      return [];
    }

    let offset = 0;

    return Object.entries(statistics.courseDistribution)
      .filter(([, count]) => count > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([course, count], index) => {

        const percentage = count / total * 100;

        const gap = Math.min(1.4, percentage * 0.15);

        const segment: CourseSegment = {
          course,
          count,
          percentage,
          color: this.courseColors[course] ??
            this.fallbackColors[index % this.fallbackColors.length],
          offset,
          length: percentage - gap
        };

        offset += percentage;

        return segment;
      });
  });

  readonly selectedCourse = computed(() => {

    return this.courseSegments().find(
      segment => segment.course === this.activeCourse()
    ) ?? null;
  });

  get courseDistribution() {

    return this.courseSegments().map(segment => ({
      course: segment.course,
      count: segment.count,
      percentage: Math.round(segment.percentage)
    }));
  }

  get ageDistribution() {

    const distribution = this.statistics().ageDistribution;

    const groups = ['16-19', '20-24', '25+'];

    const maximum = Math.max(
      1,
      ...groups.map(group => distribution[group] ?? 0)
    );

    return groups.map(group => ({
      group,
      count: distribution[group] ?? 0,
      height: (distribution[group] ?? 0) / maximum * 100
    }));
  }

  readonly ageBubbles = computed(() => {

    const distribution = this.statistics().ageDistribution;
    const total = this.statistics().totalStudents;

    const groups = [
      {
        group: '16-19',
        label: '16–19 years',
        x: 72,
        y: 110,
        color: '#ede9fe',
        textColor: '#6d28d9'
      },
      {
        group: '20-24',
        label: '20–24 years',
        x: 210,
        y: 100,
        color: '#7c3aed',
        textColor: '#ffffff'
      },
      {
        group: '25+',
        label: '25+ years',
        x: 348,
        y: 110,
        color: '#fce7f3',
        textColor: '#be185d'
      }
    ];

    const maximum = Math.max(
      1,
      ...groups.map(
        item => distribution[item.group] ?? 0
      )
    );

    return groups.map(item => {

      const count = distribution[item.group] ?? 0;

      return {
        ...item,
        count,

        percentage: total > 0
          ? Math.round(count / total * 100)
          : 0,

        radius: count === 0
          ? 25
          : Math.max(
              28,
              Math.sqrt(count / maximum) * 62
            )
      };
    });
  });

  readonly selectedAge = computed(() => {

    return this.ageBubbles().find(
      item => item.group === this.activeAge()
    ) ?? null;
  });

  readonly largestAgeGroup = computed(() => {

    const groups = [...this.ageBubbles()]
      .sort((a, b) => b.count - a.count);

    return groups[0]?.count > 0
      ? groups[0]
      : null;
  });

  readonly mostPopularCourse = computed(() => {
    return this.courseSegments()[0] ?? null;
  });

  readonly greeting = computed(() => {

    const hour = new Date().getHours();

    if (hour < 12) {
      return 'Good morning';
    }

    if (hour < 17) {
      return 'Good afternoon';
    }

    return 'Good evening';
  });

  selectCourse(course: string | null): void {
    this.activeCourse.set(course);
  }

  selectAge(group: string | null): void {
    this.activeAge.set(group);
  }

  toggleCourse(course: string): void {

    this.activeCourse.update(
      current => current === course ? null : course
    );
  }

  toggleAge(group: string): void {

    this.activeAge.update(
      current => current === group ? null : group
    );
  }

  initials(name: string): string {

    return name.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  }

  avatarColor(index: number): string {

    const colors = [
      '#ede9fe',
      '#dbeafe',
      '#fce7f3',
      '#ccfbf1',
      '#ffedd5'
    ];

    return colors[index % colors.length];
  }

  get updatedTime(): string {

    const updated = this.lastUpdated();

    if (!updated) {
      return '';
    }

    return updated.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
