import { useState } from 'react';
import { firstDecision, secondDecision } from '../content/story';
import { Reveal } from './Reveal';

type Choice = { id: string; label: string; text: string; title: string; feedback: string };

function DecisionGroup({
  title,
  description,
  options,
  selected,
  onSelect,
  step,
}: {
  title: string;
  description?: string;
  options: Choice[];
  selected: string | null;
  onSelect: (id: string) => void;
  step: string;
}) {
  const active = options.find((option) => option.id === selected);

  return (
    <div className="decision-block">
      <div className="decision-heading"><span>{step}</span><div><h3>{title}</h3>{description && <p>{description}</p>}</div></div>
      <div className="choice-list" role="group" aria-label={title}>
        {options.map((option) => (
          <button
            className={`choice-button ${selected === option.id ? 'choice-selected' : ''}`}
            key={option.id}
            type="button"
            aria-pressed={selected === option.id}
            onClick={() => onSelect(option.id)}
          >
            <span className="choice-letter">{option.label}</span>
            <span className="choice-text">{option.text}</span>
            <span className="choice-arrow" aria-hidden="true">↙</span>
          </button>
        ))}
      </div>
      {active && (
        <div className="choice-feedback" aria-live="polite">
          <span className="feedback-icon" aria-hidden="true">✳</span>
          <div><strong>{active.title}</strong><p>{active.feedback}</p></div>
        </div>
      )}
    </div>
  );
}

export function InteractiveStory() {
  const [firstChoice, setFirstChoice] = useState<string | null>(null);
  const [secondChoice, setSecondChoice] = useState<string | null>(null);

  const restart = () => {
    setFirstChoice(null);
    setSecondChoice(null);
  };

  return (
    <section className="story-section section-space" id="story">
      <div className="shell">
        <Reveal className="section-intro">
          <div className="eyebrow"><span>بخش اول</span><i /> داستان تعاملی</div>
          <h2>یک روز غیرمنتظره <em>برای مریم</em></h2>
          <p>داستان را بخوان، در دو موقعیت تصمیم بگیر و ببین چه مسئولیت‌هایی پشت یک روز به‌ظاهر معمولی پنهان مانده‌اند.</p>
        </Reveal>

        <div className="story-layout">
          <Reveal className="story-rail">
            <div className="story-portrait" aria-hidden="true"><span className="portrait-sun" /><span className="portrait-person" /><span className="portrait-child" /></div>
            <div className="story-rail-caption"><b>مریم، ۳۴ ساله</b><span>کارمند و مادر آراد</span></div>
            <div className="story-rail-line"><i /><i /><i /></div>
            <div className="story-rail-note">یک پیام کوتاه؛<br />یک روز تازه با مسئولیت‌های بیشتر.</div>
          </Reveal>

          <div className="story-content">
            <Reveal className="story-opening">
              <div className="story-time"><span>۲۲:۰۰</span> <small>ساعت ده شب</small></div>
              <p>مریم ۳۴ ساله است، کار می‌کند و یک پسر هشت‌ساله به نام آراد دارد. ساعت ۱۰ شب، پیام مدرسه روی تلفنش ظاهر می‌شود:</p>
              <blockquote>«کلاس‌های فردا به‌صورت غیرحضوری برگزار خواهد شد.»</blockquote>
              <p>مریم فردا جلسه مهمی در محل کار دارد. همسرش هم باید صبح زود از خانه بیرون برود. آراد برای شرکت در کلاس آنلاین، آماده کردن وسایل و انجام تکالیف هنوز به کمک نیاز دارد.</p>
              <p>مریم به برنامه فردایش نگاه می‌کند. حالا باید هم به کارش برسد، هم مراقب آراد باشد و هم کارهای خانه را مدیریت کند.</p>
              <div className="story-emphasis">مدرسه تعطیل شده، اما مسئولیت مراقبت نه!</div>
            </Reveal>

            <Reveal className="story-decision-wrap" delay={80}>
              <DecisionGroup
                step="تصمیم ۱"
                title="مریم چه کار کند؟"
                description="هر انتخاب می‌تواند بخشی از فشار امروز را کم کند؛ اما پیامدهای خودش را هم دارد."
                options={firstDecision}
                selected={firstChoice}
                onSelect={setFirstChoice}
              />
            </Reveal>

            <Reveal className="story-bridge">
              <span className="bridge-mark">↓</span>
              <p>روز جلو می‌رود؛ اما تقسیم کار همیشه به معنای تقسیم همه مسئولیت‌ها نیست.</p>
            </Reveal>

            <Reveal className="mental-scene">
              <div className="mental-scene-top"><span>لایه پنهان</span><span className="mental-spark" aria-hidden="true">✳</span></div>
              <h3>چه کسی به کارهای نادیده‌گرفته‌شده فکر می‌کند؟</h3>
              <p>مریم و همسرش تصمیم گرفته‌اند مراقبت از آراد را تقسیم کنند. اما هنوز چند سؤال باقی مانده:</p>
              <div className="mental-questions">
                {['چه کسی زمان کلاس را یادآوری می‌کند؟', 'چه کسی ناهار را آماده می‌کند؟', 'چه کسی تکالیف را پیگیری می‌کند؟', 'اگر اینترنت قطع شود، چه کسی مشکل را حل می‌کند؟'].map((question, index) => (
                  <div className="mental-question" key={question} style={{ animationDelay: `${index * 70}ms` }}><span>۰{index + 1}</span>{question}</div>
                ))}
              </div>
              <div className="mental-insight"><b>یک موقعیت را تصور کن:</b><p>همسر مریم غذا درست می‌کند، اما تمام برنامه‌ریزی‌ها و یادآوری‌ها همچنان بر عهده مریم است.</p><strong>آیا واقعاً مسئولیت‌ها تقسیم شده‌اند؟</strong></div>
              <p className="mental-definition">نه کاملاً. مراقبت فقط انجام دادن کارها نیست؛ فکر کردن، پیش‌بینی و برنامه‌ریزی را هم شامل می‌شود. به این بخش <b>بار ذهنی</b> می‌گویند.</p>
            </Reveal>

            <Reveal className="story-decision-wrap" delay={70}>
              <DecisionGroup
                step="تصمیم ۲"
                title="این بار چطور مسئولیت را تقسیم کنند؟"
                description="کدام راه، کارهای اجرایی و ذهنی را بهتر با هم تقسیم می‌کند؟"
                options={secondDecision}
                selected={secondChoice}
                onSelect={setSecondChoice}
              />
            </Reveal>

            <Reveal className="story-ending">
              <div className="ending-stamp">پایان روز</div>
              <h3>هزینه یک روز غیرمنتظره</h3>
              <p>مریم جلسه کاری‌اش را از دست داده و بخشی از کارهایش به شب منتقل شده است. زمانی هم برای استراحت نداشته.</p>
              <p>اگر این اتفاق بارها تکرار شود، ممکن است فرصت‌های شغلی و تحصیلی، درآمد و حتی سلامت او تحت تأثیر قرار بگیرد.</p>
              <p className="muted-note">البته شدت این پیامدها به شرایط شغلی، درآمد خانواده، امکان دورکاری، تعداد فرزندان و دسترسی به کمک جایگزین بستگی دارد.</p>
              <div className="story-final-quote">مشکل فقط برنامه شلوغ یک مادر نیست؛ مسئله این است که مسئولیت مراقبت در بسیاری از خانواده‌ها به‌طور نابرابر تقسیم می‌شود.</div>
              {firstChoice && secondChoice && (
                <div className="story-outcome" aria-live="polite">
                  <b>بازتاب انتخاب‌های تو</b>
                  <p>
                    {firstChoice === 'leave'
                      ? 'در انتخاب اول، مریم بار مراقبت را خودش به دوش گرفت؛ اگر این الگو تکرار شود، ممکن است فرصت‌های کاری و زمان شخصی او محدود شود. '
                      : firstChoice === 'father'
                        ? 'در انتخاب اول، بخشی از مراقبت به پدر سپرده شد؛ پایداری این تقسیم به روشن بودن مسئولیت‌ها بستگی دارد. '
                        : 'در انتخاب اول، برنامه مشترک در نظر گرفته شد؛ اثر آن به تقسیم واقعی اجرا و پیگیری وابسته است. '}
                    {secondChoice === 'execution'
                      ? 'در انتخاب دوم، کارهای اجرایی تقسیم شد اما بار برنامه‌ریزی ممکن است همچنان نامتوازن بماند.'
                      : secondChoice === 'ownership'
                        ? 'در انتخاب دوم، مسئولیت از یادآوری تا اجرا و پیگیری تقسیم شد؛ یعنی بار ذهنی هم دیده شد.'
                        : 'در انتخاب دوم، کمک جایگزین می‌تواند فشار را کم کند؛ البته دسترسی به آن برای همه خانواده‌ها یکسان نیست.'}
                  </p>
                </div>
              )}
              <div className="story-tools">
                <span>{firstChoice && secondChoice ? 'هر دو تصمیم را بررسی کردی.' : 'می‌توانی انتخاب‌ها را هر زمان تغییر بدهی.'}</span>
                <button className="reset-button" type="button" onClick={restart}>شروع دوباره داستان <span aria-hidden="true">↺</span></button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
