import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageHeader } from '../../shared/page-header/page-header';
import type { BreadcrumbItem } from '../../shared/page-header/page-header';

@Component({
  selector: 'app-placeholder',
  imports: [PageHeader],
  templateUrl: './placeholder.html',
  styleUrl: './placeholder.scss',
})
export class Placeholder {
  title = 'Page';
  breadcrumb: BreadcrumbItem[] = [{ label: 'Home', path: '/' }, { label: 'Page' }];

  constructor(private route: ActivatedRoute) {
    this.route.data.subscribe((data) => {
      if (data['title']) {
        this.title = data['title'];
        this.breadcrumb = [{ label: 'Home', path: '/' }, { label: this.title }];
      }
    });
  }
}
