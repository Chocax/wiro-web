import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { LangService } from '../../i18n/lang.service';
import { SITE } from '../../config';
import { Phone } from '../../ui/phone';
import { Icon } from '../../ui/icon';
import { Reveal } from '../../ui/reveal';
import { SplitBar } from '../../ui/split-bar';

@Component({
  selector: 'app-home',
  imports: [Phone, Icon, Reveal, RouterLink, SplitBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
})
export class Home {
  protected readonly l = inject(LangService);
  private readonly sanitizer = inject(DomSanitizer);
  protected readonly site = SITE;
  protected readonly tones = ['blue', 'purple', 'pink', 'orange'];

  /** Reparto del envío: lo mueve la barra del inicio y lo muestran los dos celulares. */
  protected readonly split = signal([50, 30, 20]);
  protected readonly parts = computed(() => {
    const a = this.l.c().app;
    return [
      { icon: 'house', tone: 'blue', name: a.rent, rule: a.onlyLandlord },
      { icon: 'cart', tone: 'orange', name: a.groceries, rule: a.onlySupermarkets },
      { icon: 'school', tone: 'purple', name: a.school, rule: a.onlyTuition },
    ];
  });

  /** Comercios para probar la regla del mercado. */
  protected readonly shop = signal(1);
  protected readonly shops = computed(() => {
    const a = this.l.c().app;
    return [
      { icon: 'store', name: a.supermarket, price: 86400, ok: true },
      { icon: 'phone', name: a.electronics, price: 450000, ok: false },
      { icon: 'bag', name: a.onlineStore, price: 289000, ok: false },
    ];
  });

  protected initials(name: string) {
    const w = name.split(' ');
    return w[0][0] + w[w.length > 3 ? 2 : 1][0];
  }

  protected readonly launch = computed(() => SITE.launchVideo[this.l.lang()]);

  protected readonly videoUrl = computed(() =>
    SITE.videoEmbedUrl ? this.sanitizer.bypassSecurityTrustResourceUrl(SITE.videoEmbedUrl) : null,
  );

  protected toVideo() {
    document.getElementById('video')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
