import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes)
      ]
    }).compileComponents();

  });

  it('should create the application', () => {

    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    expect(app).toBeTruthy();

  });

  it('should have EduSphere as the title', () => {

    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance.title)
      .toBe('EduSphere');

  });

  it('should display the application title', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    expect(element.querySelector('h1')?.textContent)
      .toContain('EduSphere');

  });

  it('should display three navigation links', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;

    const links = element.querySelectorAll('.navigation a');

    expect(links.length).toBe(3);

  });

});