import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { LangService } from '../../i18n/lang.service';
import { SITE } from '../../config';
import { Icon } from '../../ui/icon';
import { Reveal } from '../../ui/reveal';
import { PageHead } from '../../ui/page-head';
import { NextLink } from '../../ui/next-link';
import { SplitBar } from '../../ui/split-bar';

@Component({
  selector: 'app-campaign',
  imports: [Icon, Reveal, PageHead, NextLink, SplitBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @let c = l.c();
    <app-page-head [eyebrow]="c.campaign.eyebrow" [title]="c.campaign.title" [sub]="c.campaign.body" tone="orange" />

    <!-- Aporte con instrucciones -->
    <section class="section pledge-sec">
      <div class="wrap">
        <div class="pledge-head">
          <h2 class="h-lg">{{ c.campaign.rewardsTitle }}</h2>
          <p class="body-lg muted">{{ c.campaign.rewardsSub }}</p>
        </div>
        <div class="pledge">
          <div class="tiers" role="radiogroup" [attr.aria-label]="c.campaign.pledge">
            @for (r of c.campaign.rewards; track r.price; let i = $index) {
              <label class="tier" [class.on]="tier() === i" [attr.data-tone]="tones[i]">
                <input type="radio" name="tier" [value]="i" [checked]="tier() === i" (change)="tier.set(i)" />
                <span class="tier-p">{{ l.money(r.price, 'USD') }}</span>
                <span class="tier-x"><strong>{{ r.name }}</strong>{{ r.body }}</span>
                @if (r.featured) { <span class="tier-tag">{{ c.campaign.featured }}</span> }
              </label>
            }
          </div>

          @let r = c.campaign.rewards[tier()];
          <div class="pass" aria-live="polite">
            <div class="pass-top">
              <span class="pass-w" aria-hidden="true">W</span>
              <span class="pass-k">{{ c.campaign.pass }}</span>
              <span class="pass-n">{{ r.name }}</span>
              <span class="pass-p">{{ l.money(r.price, 'USD') }}</span>
            </div>
            <div class="pass-body">
              <ul>
                @for (x of r.items; track x) { <li><app-icon name="check" size="18" [stroke]="2" />{{ x }}</li> }
              </ul>
              <button type="button" class="btn btn-buy" (click)="reward.set(tier())">{{ c.campaign.select }}</button>
            </div>
          </div>
        </div>

        <div class="pledge-split">
          <div class="pledge-split-t">
            <h3 class="h-sub">{{ c.campaign.pledgeRules }}</h3>
            <p class="muted">{{ c.campaign.pledgeHint }}</p>
          </div>
          <app-split-bar [parts]="c.campaign.parts" [total]="r.price" [label]="c.hero.splitLabel" [step]="5" [min]="15" [(shares)]="shares" />
        </div>

        <div class="goal-line">
          <span><strong>{{ l.money(site.pledgedUsd, 'USD') }}</strong> {{ c.campaign.pledged }} {{ l.money(site.goalUsd, 'USD') }} {{ c.campaign.goal }}</span>
          <span class="goal-status">{{ c.campaign.status }}</span>
          <span class="muted">{{ c.campaign.note }}</span>
        </div>
      </div>
    </section>

    <!-- Riesgos -->
    <section class="section light">
      <div class="wrap risks">
        <h2 class="h-lg" reveal>{{ c.risks.title }}</h2>
        <dl>
          @for (x of c.risks.items; track x.title) {
            <div reveal><dt>{{ x.title }}</dt><dd>{{ x.body }}</dd></div>
          }
        </dl>
      </div>
    </section>

    <!-- Preguntas -->
    <section class="section tight">
      <div class="wrap faq-grid">
        <div reveal>
          <h2 class="h-lg">{{ c.faq.title }}</h2>
        </div>
        <div class="faq" reveal>
          @for (f of c.faq.items; track f.q; let i = $index) {
            <div class="faq-item" [class.open]="openFaq() === i">
              <button type="button" class="faq-q" (click)="openFaq.set(openFaq() === i ? null : i)" [attr.aria-expanded]="openFaq() === i">
                <span>{{ f.q }}</span><app-icon name="plus" size="20" />
              </button>
              <div class="faq-a"><p>{{ f.a }}</p></div>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section tight"><app-next-link to="/screens" [label]="c.nav.screens" /></section>

    @if (reward() !== null) {
      <div class="modal-bg" (click)="reward.set(null)">
        <div class="modal" role="dialog" aria-modal="true" (click)="$event.stopPropagation()">
          <div class="aurora" aria-hidden="true"><i></i><i></i><i></i></div>
          <span class="brand-mark lg">W</span>
          <span class="eyebrow">{{ c.campaign.rewards[reward()!].name }} · {{ l.money(c.campaign.rewards[reward()!].price, 'USD') }}</span>
          <h3 class="h-sub">{{ c.campaign.modalTitle }}</h3>
          <p class="muted-2">{{ c.campaign.modalBody }}</p>
          <button type="button" class="btn btn-buy" (click)="reward.set(null)">{{ c.campaign.modalClose }}</button>
        </div>
      </div>
    }
  `,
})
export class Campaign {
  protected readonly l = inject(LangService);
  protected readonly site = SITE;
  protected readonly reward = signal<number | null>(null);
  protected readonly openFaq = signal<number | null>(0);
  /** Recompensa elegida y reparto del aporte. */
  protected readonly tier = signal(2);
  protected readonly shares = signal([50, 25, 25]);
  protected readonly tones = ['blue', 'purple', 'pink', 'orange'];

  @HostListener('document:keydown.escape')
  onEsc() {
    this.reward.set(null);
  }
}
