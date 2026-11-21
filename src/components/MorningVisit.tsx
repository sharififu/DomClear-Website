import { useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import './MorningVisit.css';

const moments = [
  {
    id: 'rota', label: 'On the rota', time: '07:45', title: 'Before the first call',
    description: 'Jo checks her rota before setting off. Margaret is her first visit of the morning.',
    fields: [
      ['Scheduled visit', '08:00–08:30 · Breakfast call'],
      ['Care plan', 'Offer Margaret a choice of breakfast. She likes to make her own tea.'],
    ],
    href: '/home-care-scheduling-software', link: 'Explore scheduling',
  },
  {
    id: 'visit', label: 'At home', time: '08:00', title: 'In Margaret’s kitchen',
    description: 'Margaret chooses porridge today. Jo opens the visit on her phone and records what they did together.',
    fields: [
      ['Food and drink', 'Porridge with milk and a cup of tea.'],
      ['Visit note', 'Margaret made her tea while I prepared breakfast. We ate at the kitchen table.'],
    ],
    href: '/care-management-app', link: 'Explore the carer app',
  },
  {
    id: 'handover', label: 'Handover', time: '08:30', title: 'For the next carer',
    description: 'Before leaving, Jo adds the detail Margaret wants the lunchtime carer to know.',
    fields: [
      ['From Jo', 'Margaret asked for lunch a little early today. Her sister is visiting this afternoon.'],
      ['Visit record', 'Breakfast call completed at 08:30.'],
    ],
    href: '/care-management-app', link: 'Explore visit records',
  },
];

export function MorningVisit() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = moments.length - 1;
    let next: number;
    switch (event.key) {
      case 'ArrowRight': next = (index + 1) % moments.length; break;
      case 'ArrowLeft': next = (index + last) % moments.length; break;
      case 'Home': next = 0; break;
      case 'End': next = last; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <section id="morning-visit" className="morning-visit" aria-labelledby="morning-visit-title">
      <div className="morning-visit__spread">
        <img className="morning-visit__photo" src="/demo-media/women%20on%20Domiclear%20app.png"
          width="928" height="1120" loading="lazy" decoding="async"
          alt="A carer checking DomiClear on her phone during a home visit" />
        <div className="morning-visit__story">
          <p className="morning-visit__eyebrow">An example home visit</p>
          <h2 id="morning-visit-title">Breakfast with <em>Margaret.</em></h2>
          <p className="morning-visit__intro">Follow one morning call through DomiClear, from Jo’s first look at the rota to the note she leaves for lunch.</p>
          <div className="morning-visit__tabs" role="tablist" aria-label="Moments in Margaret’s visit">
            {moments.map((moment, index) => (
              <button key={moment.id} type="button" role="tab" id={`moment-${moment.id}`}
                aria-selected={selected === index} aria-controls={`record-${moment.id}`}
                tabIndex={selected === index ? 0 : -1}
                ref={(node) => { tabs.current[index] = node; }}
                onClick={() => setSelected(index)} onKeyDown={(event) => navigate(event, index)}>
                <span className="morning-visit__time">{moment.time}</span>
                {moment.label}
              </button>
            ))}
          </div>
          {moments.map((moment, index) => (
            <div key={moment.id} id={`record-${moment.id}`} role="tabpanel"
              aria-labelledby={`moment-${moment.id}`} hidden={selected !== index} tabIndex={0}>
              <h3>{moment.title}</h3>
              <p className="morning-visit__description">{moment.description}</p>
              <dl>{moment.fields.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}</dl>
              <a href={moment.href}>{moment.link}<ArrowRightIcon aria-hidden="true" /></a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
