import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppFooter } from "./components/app.footer";
import { AppTopbar } from './components/app.topbar';
import { RecentActivityWidget } from "./components/dashboard/recentactivitywidget";
import { SalesTrendWidget } from "./components/dashboard/salestrendwidget";
import { StatsWidget } from "./components/dashboard/statswidget";

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    AppTopbar,
    StatsWidget,
    SalesTrendWidget,
    RecentActivityWidget,
    AppFooter,
  ],
  template: `
    <div
      class="bg-surface-50 dark:bg-surface-950 min-h-screen p-8 flex flex-col gap-6"
    >
      <app-topbar />
      <div class="flex flex-col w-full max-w-7xl mx-auto gap-6 flex-1">
        <stats-widget />
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <sales-trend-widget />
          <recent-activity-widget />
        </div>
        <router-outlet />
      </div>
      <app-footer />
    </div>
  `
})
export class App {
}
