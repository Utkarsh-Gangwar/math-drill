import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LayoutService } from '../layout.service';
import { NAV_ITEMS } from '../nav-items';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.collapsed]': 'collapsed()',
  },
})
export class Sidebar {
  protected readonly layout = inject(LayoutService);
  protected readonly items = NAV_ITEMS;

  protected readonly collapsed = this.layout.collapsed;
  protected readonly toggleLabel = computed(() =>
    this.collapsed() ? 'Expand navigation' : 'Collapse navigation',
  );

  protected toggle(): void {
    this.layout.toggle();
  }

  protected onNavigate(): void {
    this.layout.collapseIfNarrow();
  }
}
