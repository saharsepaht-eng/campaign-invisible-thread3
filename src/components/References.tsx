import { references } from '../content/references';
import { Reveal } from './Reveal';

export function References() {
  return (
    <section className="references-section section-space" id="references">
      <div className="shell references-shell">
        <Reveal className="references-intro">
          <div className="eyebrow"><span>برای مطالعه بیشتر</span><i /> منابع</div>
          <h2>رد پای دانسته‌ها</h2>
          <p>مفاهیم و داده‌های این تجربه بر پایه منابع زیر تنظیم شده‌اند. محدودیت‌های هر داده باید در کنار همان عدد دیده شود.</p>
        </Reveal>
        <div className="reference-list">
          {references.map((reference, index) => (
            <Reveal className="reference-item" key={reference.name} delay={index * 45}>
              <span className="reference-number">۰{index + 1}</span>
              <div><b>{reference.name}</b><p>{reference.title}</p></div>
              {reference.url ? <a href={reference.url} target="_blank" rel="noreferrer" aria-label={`مشاهده منبع ${reference.name}`}>↗</a> : <span className="reference-book" aria-label="منبع کتابی">کتاب</span>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
