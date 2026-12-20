import { learningStations, careExamples, mentalLoadItems, actionAreas } from '../content/learning';
import { Reveal } from './Reveal';

function StationLabel({ number, eyebrow }: { number: string; eyebrow: string }) {
  return <div className="station-label"><span>{number}</span><small>{eyebrow}</small></div>;
}

export function LearningJourney() {
  return (
    <section className="learning-section section-space" id="learning">
      <div className="shell">
        <Reveal className="section-intro learning-intro">
          <div className="eyebrow"><span>بخش دوم</span><i /> مسیر یادگیری</div>
          <h2>پشت صحنه یک <em>مسئولیت نامرئی</em></h2>
          <p>در هفت ایستگاه، از معنای کار مراقبتی تا راه‌هایی برای تقسیم عادلانه‌تر آن پیش می‌رویم.</p>
        </Reveal>

        <div className="station-map" aria-label="هفت ایستگاه مسیر یادگیری">
          {learningStations.map((station, index) => (
            <a href={`#station-${index + 1}`} className={`station-map-item map-item-${index + 1}`} key={station.number}>
              <span>{station.number}</span><small>{station.title}</small>
            </a>
          ))}
        </div>

        <div className="learning-track">
          <section className="learning-station station-one" id="station-1">
            <Reveal className="station-heading">
              <StationLabel number="۰۱" eyebrow="دیدن کاری که همیشه حاضر است" />
              <h3>{learningStations[0].title}</h3>
              <p>{learningStations[0].intro}</p>
            </Reveal>
            <div className="care-grid">
              {careExamples.map((item, index) => (
                <Reveal key={item.title} delay={index * 65} className="care-item">
                  <span className="care-icon" aria-hidden="true">{item.icon}</span>
                  <div><b>{item.title}</b><p>{item.detail}</p></div>
                </Reveal>
              ))}
            </div>
            <Reveal className="ilo-highlight">
              <div className="ilo-number">۷۶٫۲<small>٪</small></div>
              <div className="ilo-copy"><span>یک واقعیت جهانی</span><p>زنان ۷۶٫۲ درصد از کل ساعات کار مراقبتی بدون دستمزد در جهان را انجام می‌دهند؛ حدود ۳٫۲ برابر مردان.</p><small>سازمان بین‌المللی کار، ۲۰۱۸</small></div>
              <div className="ilo-orbit" aria-hidden="true">٪</div>
            </Reveal>
            <p className="station-footnote">این کارها ارزش اجتماعی و اقتصادی دارند؛ اما چون اغلب بدون دستمزد و در خانه انجام می‌شوند، در شاخص‌هایی مانند تولید ناخالص داخلی به‌خوبی دیده نمی‌شوند.</p>
          </section>

          <section className="learning-station station-two" id="station-2">
            <Reveal className="station-heading">
              <StationLabel number="۰۲" eyebrow="وقتی ساعت کاری تمام می‌شود" />
              <h3>{learningStations[1].title}</h3>
              <p>آرلی هوکشیلد با مفهوم «شیفت دوم» به وضعیتی اشاره می‌کند که فرد پس از پایان کار یا تحصیل، در خانه مسئولیت‌های دیگری را آغاز می‌کند.</p>
            </Reveal>
            <Reveal className="shift-visual">
              <div className="shift-block shift-first"><span>شیفت اول</span><b>شغل یا تحصیل</b><small>ساعت کاری، کلاس و وظایف بیرون از خانه</small></div>
              <div className="shift-connector"><span>بعد از پایان روز</span><b aria-hidden="true">←</b></div>
              <div className="shift-block shift-second"><span>شیفت دوم</span><b>مراقبت و مدیریت خانه</b><small>غذا، نظافت، فرزندان و هماهنگی کارها</small></div>
            </Reveal>
            <Reveal className="shift-note"><span aria-hidden="true">✳</span><p>وقتی مدرسه تعطیل می‌شود، شیفت دوم ممکن است درست وسط ساعات کاری مادر قرار بگیرد.</p></Reveal>
          </section>

          <section className="learning-station station-three" id="station-3">
            <Reveal className="station-heading">
              <StationLabel number="۰۳" eyebrow="مسئولیتی که به چشم نمی‌آید" />
              <h3>{learningStations[2].title}</h3>
              <p>{learningStations[2].intro}</p>
            </Reveal>
            <div className="mental-load-list">
              {mentalLoadItems.map((item, index) => (
                <Reveal key={item} delay={index * 60} className="mental-load-item">
                  <span className="mental-load-number">۰{index + 1}</span><span>{item}</span><i aria-hidden="true">↙</i>
                </Reveal>
              ))}
            </div>
            <Reveal className="key-message"><span>یادآوری مهم</span><p>تقسیم مسئولیت فقط تقسیم انجام کارها نیست؛ <b>فکر کردن و برنامه‌ریزی هم باید تقسیم شود.</b></p></Reveal>
          </section>

          <section className="learning-station station-four" id="station-4">
            <Reveal className="station-heading">
              <StationLabel number="۰۴" eyebrow="نگاهی به داده‌های ایران" />
              <h3>{learningStations[3].title}</h3>
              <p>بر اساس طرح گذران وقت مرکز آمار ایران برای افراد ۱۵ ساله و بیشتر در نقاط شهری، در بهار ۱۴۰۴:</p>
            </Reveal>
            <Reveal className="statistics-panel">
              <div className="statistics-title"><span>زمان روزانه خدمات خانگی بدون مزد</span><small>بهار ۱۴۰۴ · نقاط شهری</small></div>
              <div className="stat-row stat-women"><div className="stat-topline"><b>زنان</b><strong>۴ ساعت و ۴۲ دقیقه</strong></div><div className="stat-track"><span style={{ width: '100%' }} /></div></div>
              <div className="stat-row stat-men"><div className="stat-topline"><b>مردان</b><strong>۱ ساعت و ۱ دقیقه</strong></div><div className="stat-track"><span style={{ width: '21.6%' }} /></div></div>
              <div className="stat-difference"><span>فاصله روزانه</span><b>۳ ساعت و ۴۱ دقیقه</b></div>
              <div className="stat-week"><span>اگر این فاصله هر روز تکرار شود</span><strong>حدود ۲۶ ساعت در هفته</strong></div>
            </Reveal>
            <Reveal className="statistics-caution"><span aria-hidden="true">!</span><p><b>محدودیت داده را فراموش نکنیم:</b> این آمار مربوط به نقاط شهری است و مستقیماً اثر تعطیلی مدارس را اندازه‌گیری نمی‌کند. برای بررسی آن، پژوهش اختصاصی لازم است.</p></Reveal>
            <p className="station-footnote">منبع: طرح گذران وقت مرکز آمار ایران، به نقل از خبرگزاری ایسنا و بازنشر در عصر ایران. رقم مردان از تفاضل دو عدد گزارش‌شده محاسبه شده است.</p>
          </section>

          <section className="learning-station station-five" id="station-5">
            <Reveal className="station-heading">
              <StationLabel number="۰۵" eyebrow="اثرهایی فراتر از خستگی روزانه" />
              <h3>{learningStations[4].title}</h3>
              <p>بار نامتناسب مراقبت می‌تواند به‌تدریج فرصت‌های مختلف زندگی زنان را محدود کند.</p>
            </Reveal>
            <Reveal className="consequence-flow">
              <div><span>۰۱</span><b>زمان کمتر</b></div><i aria-hidden="true">←</i>
              <div><span>۰۲</span><b>فرصت شغلی و تحصیلی کمتر</b></div><i aria-hidden="true">←</i>
              <div><span>۰۳</span><b>درآمد کمتر</b></div><i aria-hidden="true">←</i>
              <div><span>۰۴</span><b>استقلال اقتصادی کمتر</b></div>
            </Reveal>
            <div className="impact-tags">
              {['کاهش ساعت کاری', 'از دست رفتن فرصت تحصیلی', 'استراحت کمتر', 'کاهش مشارکت اجتماعی'].map((tag, index) => <Reveal delay={index * 65} key={tag}><span>{tag}</span></Reveal>)}
            </div>
            <p className="station-footnote">شدت این پیامدها برای همه یکسان نیست؛ درآمد، نوع شغل، تعداد فرزندان و دسترسی به خدمات مراقبتی در آن نقش دارند.</p>
          </section>

          <section className="learning-station station-six" id="station-6">
            <Reveal className="station-heading">
              <StationLabel number="۰۶" eyebrow="از خانه تا تصمیم‌های عمومی" />
              <h3>{learningStations[5].title}</h3>
              <p>مدرسه علاوه بر آموزش، بخشی از مراقبت روزانه کودکان را نیز بر عهده دارد. با توقف آموزش حضوری، بخشی از این مسئولیت به خانه منتقل می‌شود.</p>
            </Reveal>
            <div className="public-questions">
              {[
                'چه کسی از کودکان مراقبت می‌کند؟',
                'والدین شاغل چه امکاناتی دارند؟',
                'آیا خدمات جایگزین وجود دارد؟',
                'بار اضافه مراقبت بر دوش چه کسی می‌افتد؟',
              ].map((question, index) => (
                <Reveal delay={index * 65} key={question} className="public-question"><span>۰{index + 1}</span><b>{question}</b><i aria-hidden="true">؟</i></Reveal>
              ))}
            </div>
            <Reveal className="public-note"><p>تعطیلی گاهی برای حفظ سلامت و ایمنی ضروری است؛ اما پیامدهای جانبی آن هم باید دیده و جبران شود.</p></Reveal>
          </section>

          <section className="learning-station station-seven" id="station-7">
            <Reveal className="station-heading">
              <StationLabel number="۰۷" eyebrow="راه‌هایی برای تقسیم مسئولیت" />
              <h3>{learningStations[6].title}</h3>
              <p>برای تغییر پایدار، مشارکت چند سطح لازم است. هر بخش می‌تواند بخشی از بار نامرئی را قابل‌دیدن و قابل‌تقسیم کند.</p>
            </Reveal>
            <div className="action-list">
              {actionAreas.map((area, index) => (
                <Reveal delay={index * 70} className="action-area" key={area.label}>
                  <span className="action-index">۰{index + 1}</span>
                  <div className="action-copy"><small>{area.label}</small><b>{area.title}</b><p>{area.detail}</p></div>
                  <span className="action-spark" aria-hidden="true">✳</span>
                </Reveal>
              ))}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
