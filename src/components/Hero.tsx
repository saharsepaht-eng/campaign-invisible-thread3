import { Reveal } from './Reveal';

export function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grain" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy">
          <Reveal className="hero-kicker"><span className="kicker-dot" /> روایت یک مسئولیت نادیده‌گرفته‌شده</Reveal>
          <Reveal delay={90}>
            <h1>وقتی مدرسه تعطیل می‌شود، <em>چه کسی</em> شیفت اضافه می‌ایستد؟</h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="hero-subtitle">کار مراقبتی بدون دستمزد، نابرابری جنسیتی و مسئولیت اجتماعی</p>
          </Reveal>
          <Reveal delay={240}>
            <p className="hero-description">تعطیلی مدرسه، نیازهای کودک را تعطیل نمی‌کند. این تجربه تعاملی دعوتی است برای دیدن کارهایی که ادامه پیدا می‌کنند؛ حتی وقتی کسی آن‌ها را به حساب نمی‌آورد.</p>
          </Reveal>
          <Reveal delay={310} className="hero-actions">
            <a className="button button-primary" href="#story">ورود به داستان <span aria-hidden="true">←</span></a>
            <a className="text-link" href="#learning">رفتن به مسیر یادگیری</a>
          </Reveal>
          <Reveal delay={390} className="hero-meta">
            <span>۷ ایستگاه یادگیری</span><i /> <span>یک داستان تعاملی</span><i /> <span>یک چالش واقعی</span>
          </Reveal>
        </div>

        <Reveal delay={180} className="hero-art-wrap">
          <div className="hero-art" aria-label="تصویر انتزاعی رشته‌های پیوسته مراقبت" role="img">
            <span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" />
            <svg className="thread-illustration" viewBox="0 0 520 520" fill="none" aria-hidden="true">
              <path d="M82 296C128 198 178 365 228 253C273 153 312 170 345 257C381 352 426 305 448 218" stroke="#621E3E" strokeWidth="7" strokeLinecap="round" />
              <path d="M68 356C130 270 173 430 245 330C307 244 322 252 369 323C411 387 445 352 463 290" stroke="#667436" strokeWidth="5" strokeLinecap="round" strokeDasharray="2 13" />
              <path d="M120 144C181 82 247 103 273 164C304 237 352 115 409 140" stroke="#D9828D" strokeWidth="6" strokeLinecap="round" />
              <circle cx="82" cy="296" r="16" fill="#FECE8E" stroke="#621E3E" strokeWidth="5" />
              <circle cx="228" cy="253" r="13" fill="#C6C954" stroke="#667436" strokeWidth="4" />
              <circle cx="345" cy="257" r="18" fill="#D9828D" stroke="#621E3E" strokeWidth="5" />
              <circle cx="448" cy="218" r="12" fill="#FECE8E" stroke="#667436" strokeWidth="4" />
              <path d="M117 407C144 370 179 370 198 405C217 441 256 448 284 410" stroke="#D9828D" strokeWidth="4" strokeLinecap="round" />
              <circle cx="284" cy="410" r="8" fill="#621E3E" />
            </svg>
            <div className="art-note note-top"><span>۱</span><b>مراقبت</b><small>همیشه در جریان</small></div>
            <div className="art-note note-bottom"><span>۲</span><b>مسئولیت</b><small>گاهی نادیده‌گرفته‌شده</small></div>
            <div className="art-caption">رشته‌هایی که زندگی روزمره را به هم وصل می‌کنند.</div>
          </div>
        </Reveal>
      </div>
      <a className="scroll-cue" href="#story"><span className="scroll-line" /><span>برای ادامه پایین برو</span><b aria-hidden="true">↓</b></a>
    </section>
  );
}
