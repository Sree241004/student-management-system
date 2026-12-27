import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();
  });

  it('should create the application', () => {

    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have the EduSphere title', () => {

    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance.title)
      .toBe('EduSphere');
  });

  it('should render the application brand', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('h1').textContent)
      .toContain('EduSphere');
  });

  it('should render three navigation links', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelectorAll('.navigation a').length
    ).toBe(3);
  });
});
