import { ArrowDown, ArrowRight, Check, Minus, TriangleAlert, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Blok, Samenvatting } from '@/data/leren/samenvatting/types';
import Beeld from './Beeld';
import Picto from './Picto';
import './exam-summary.css';

function BlokInhoud({ blok }: { blok: Blok }) {
  switch (blok.type) {
    case 'beeld':
      return <Beeld naam={blok.beeld} />;

    case 'cijfers':
      return (
        <ul className="xs-cijfers">
          {blok.items.map(i => (
            <li key={i.cijfer + i.titel}>
              {i.icon && <span className="xs-pic"><Picto name={i.icon} /></span>}
              <strong className={cn(i.cijfer.length > 7 && 'lang')}>{i.cijfer}</strong>
              <b>{i.titel}</b>
              {i.tekst && <p>{i.tekst}</p>}
            </li>
          ))}
        </ul>
      );

    case 'tijdlijn':
      return (
        <ol className="xs-lijn">
          {blok.items.map(i => (
            <li key={i.jaar}>
              <span className="xs-pic"><Picto name={i.icon} /></span>
              <div>
                <strong>{i.jaar}</strong>
                <b>{i.titel}</b>
                {i.tekst && <p>{i.tekst}</p>}
              </div>
            </li>
          ))}
        </ol>
      );

    case 'dagen':
      return (
        <ul className="xs-dagen">
          {blok.items.map(i => (
            <li key={i.dag + i.maand}>
              <span className="xs-blad"><small>{i.maand}</small><strong>{i.dag}</strong></span>
              <div><b>{i.titel}</b>{i.tekst && <p>{i.tekst}</p>}</div>
            </li>
          ))}
        </ul>
      );

    case 'tegels':
      return (
        <ul className={cn('xs-tegels', blok.items.length % 3 === 0 && 'drie')}>
          {blok.items.map(i => (
            <li key={i.titel}>
              <span className="xs-pic"><Picto name={i.icon} /></span>
              <b>{i.titel}</b>
              {i.tekst && <p>{i.tekst}</p>}
            </li>
          ))}
        </ul>
      );

    case 'wegwijzer':
      return (
        <div className="xs-weg">
          {blok.links && <div className="xs-weg-kop" aria-hidden><span>{blok.links}</span><span>{blok.rechts}</span></div>}
          <ul>
            {blok.items.map(i => (
              <li key={i.als}>
                <span className="xs-pic"><Picto name={i.icon} size={22} /></span>
                <span className="xs-als">{i.als}</span>
                <ArrowRight size={18} aria-hidden />
                <b>{i.dan}</b>
              </li>
            ))}
          </ul>
        </div>
      );

    case 'versus':
      return (
        <ul className={cn('xs-versus', blok.items.length === 3 && 'drie')}>
          {blok.items.map(i => (
            <li key={i.titel}>
              <span className="xs-pic groot"><Picto name={i.icon} size={32} /></span>
              <b>{i.titel}</b>
              <ul>{i.punten.map(p => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ul>
      );

    case 'stappen':
      return (
        <ol className="xs-stappen" style={{ '--n': blok.items.length } as React.CSSProperties}>
          {blok.items.map((i, n) => (
            <li key={i.titel}>
              <span className="xs-pic"><Picto name={i.icon} /><small>{n + 1}</small></span>
              <div><b>{i.titel}</b>{i.tekst && <p>{i.tekst}</p>}</div>
            </li>
          ))}
        </ol>
      );

    case 'mag':
      return (
        <div className="xs-mag">
          <div className="wel">
            <b>{blok.welKop ?? 'Dit mag'}</b>
            <ul>{blok.wel.map(t => <li key={t}><Check size={18} strokeWidth={3} aria-hidden />{t}</li>)}</ul>
          </div>
          <div className="niet">
            <b>{blok.nietKop ?? 'Dit mag niet'}</b>
            <ul>{blok.niet.map(t => <li key={t}><X size={18} strokeWidth={3} aria-hidden />{t}</li>)}</ul>
          </div>
        </div>
      );

    case 'leeftijd': {
      const pct = (n: number) => ((n - blok.van) / (blok.tot - blok.van)) * 100;
      return (
        <div className="xs-leeftijd">
          <ul>
            {blok.items.map(i => (
              <li key={i.titel}>
                <span className="sr-only">{`${i.titel}: ${i.van} tot ${i.tot} jaar`}</span>
                <span aria-hidden className="xs-naam">{i.titel}</span>
                <span aria-hidden className="xs-baan">
                  <i className={cn(i.accent && 'accent')} style={{ insetInlineStart: `${pct(i.van)}%`, width: `${pct(i.tot) - pct(i.van)}%` }}>
                    {`${i.van}–${i.tot}`}
                  </i>
                </span>
              </li>
            ))}
          </ul>
          <div className="xs-as" aria-hidden>
            {blok.stappen.map(s => <span key={s} style={{ insetInlineStart: `${pct(s)}%` }}>{s}</span>)}
          </div>
          <p>Leeftijd in jaren</p>
        </div>
      );
    }

    case 'som':
      return (
        <div className="xs-som">
          <div className="xs-som-kant"><span className="xs-pic groot"><Picto name={blok.begin.icon} size={32} /></span><b>{blok.begin.titel}</b><p>{blok.begin.tekst}</p></div>
          <ArrowDown className="xs-som-pijl" size={22} aria-hidden />
          <ul>
            {blok.eraf.map(i => (
              <li key={i.titel}>
                <Minus size={18} strokeWidth={3} aria-hidden />
                <span><b>{i.titel}</b>{i.tekst && <p>{i.tekst}</p>}</span>
              </li>
            ))}
          </ul>
          <ArrowDown className="xs-som-pijl" size={22} aria-hidden />
          <div className="xs-som-kant eind"><span className="xs-pic groot"><Picto name={blok.eind.icon} size={32} /></span><b>{blok.eind.titel}</b><p>{blok.eind.tekst}</p></div>
        </div>
      );

    case 'bakken':
      return (
        <ul className="xs-bakken">
          {blok.items.map(i => (
            <li key={i.titel}>
              <span className={`xs-bak ${i.kleur}`} aria-hidden><Picto name={i.icon} size={26} /></span>
              <b>{i.titel}</b>
              {i.tekst && <p>{i.tekst}</p>}
            </li>
          ))}
        </ul>
      );
  }
}

/** De examensamenvatting onder elk KNM-onderdeel: wat je moet weten, in beeld. */
export default function ExamSummary({ data }: { data: Samenvatting }) {
  return (
    <section className="xs" aria-label="Dit moet je weten voor het examen">
      <header className="xs-top">
        <span className="xs-top-pic"><Picto name="rapport" size={28} /></span>
        <h3>Dit moet je weten voor het examen</h3>
      </header>
      <div className="xs-lijf">
        {data.blokken.map((blok, i) => (
          <div key={i} className="xs-blok">
            {blok.kop && <h4>{blok.kop}</h4>}
            <BlokInhoud blok={blok} />
          </div>
        ))}
        <p className="xs-letop">
          <TriangleAlert size={22} aria-hidden />
          <span><b>Let op.</b> {data.letOp}</span>
        </p>
      </div>
    </section>
  );
}
