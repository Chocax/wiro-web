import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
} from '@angular/core';
import { LangService } from '../i18n/lang.service';
import { Icon } from './icon';

export interface SplitPart {
  icon: string;
  tone: string;
  name: string;
  rule: string;
}

/**
 * Barra que reparte un monto en partes, cada una con su regla.
 * `shares` son porcentajes enteros que siempre suman 100. Se mueve arrastrando o con las flechas del teclado.
 */
@Component({
  selector: 'app-split-bar',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'split' },
  template: `
    <div class="split-track">
      @for (p of parts(); track $index; let i = $index) {
        <div class="split-seg" [attr.data-tone]="p.tone" [style.width.%]="shares()[i]">
          <span class="split-name"
            ><app-icon [name]="p.icon" size="18" [stroke]="2" /><span>{{ p.name }}</span></span
          >
          <span class="split-amt">{{ amount(i) }}</span>
        </div>
      }
      @for (h of handles(); track h.i) {
        <button
          type="button"
          class="split-handle"
          role="slider"
          [style.left.%]="h.at"
          [attr.aria-label]="label() + ': ' + parts()[h.i].name + ' / ' + parts()[h.i + 1].name"
          [attr.aria-valuemin]="h.min"
          [attr.aria-valuemax]="h.max"
          [attr.aria-valuenow]="h.at"
          [attr.aria-valuetext]="
            parts()[h.i].name +
            ' ' +
            amount(h.i) +
            ', ' +
            parts()[h.i + 1].name +
            ' ' +
            amount(h.i + 1)
          "
          (pointerdown)="down($event)"
          (pointermove)="move($event, h.i)"
          (keydown)="key($event, h.i)"
        >
          <i></i>
        </button>
      }
    </div>
    <ul class="split-rules">
      @for (p of parts(); track $index; let i = $index) {
        <li [attr.data-tone]="p.tone" [style.width.%]="shares()[i]">
          <span class="split-rule-n"
            >{{ p.name }} <b>{{ amount(i) }}</b></span
          >
          <span class="split-rule"><app-icon name="lock" size="14" />{{ p.rule }}</span>
        </li>
      }
    </ul>
  `,
})
export class SplitBar {
  private readonly l = inject(LangService);
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly parts = input.required<SplitPart[]>();
  readonly total = input.required<number>();
  readonly label = input('');
  /** Tamaño del paso y mínimo de cada parte, en puntos porcentuales. */
  readonly step = input(2);
  readonly min = input(14);
  readonly shares = model<number[]>([50, 30, 20]);

  protected readonly handles = computed(() => {
    const s = this.shares();
    let acc = 0;
    return s.slice(0, -1).map((v, i) => {
      const start = acc;
      acc += v;
      return { i, at: acc, min: start + this.min(), max: start + v + s[i + 1] - this.min() };
    });
  });

  protected amount(i: number) {
    return this.l.money((this.total() * this.shares()[i]) / 100, 'USD');
  }

  protected down(e: PointerEvent) {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  protected move(e: PointerEvent, i: number) {
    if (!(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) return;
    const box = this.el.nativeElement.querySelector('.split-track')!.getBoundingClientRect();
    this.set(i, ((e.clientX - box.left) / box.width) * 100);
  }

  protected key(e: KeyboardEvent, i: number) {
    const h = this.handles()[i];
    const to: Record<string, number> = {
      ArrowLeft: h.at - this.step(),
      ArrowDown: h.at - this.step(),
      ArrowRight: h.at + this.step(),
      ArrowUp: h.at + this.step(),
      Home: h.min,
      End: h.max,
    };
    if (!(e.key in to)) return;
    e.preventDefault();
    this.set(i, to[e.key]);
  }

  /** Mueve la división `i` a la posición `pos` (0 a 100) sin tocar las demás partes. */
  private set(i: number, pos: number) {
    const h = this.handles()[i];
    const at = Math.min(h.max, Math.max(h.min, Math.round(pos / this.step()) * this.step()));
    if (at === h.at) return;
    this.shares.update((s) =>
      s.map((v, k) => (k === i ? v + at - h.at : k === i + 1 ? v - at + h.at : v)),
    );
  }
}
