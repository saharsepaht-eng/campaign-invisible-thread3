import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractiveStory } from './components/InteractiveStory';
import { LearningJourney } from './components/LearningJourney';
import { FinalChallenge } from './components/FinalChallenge';
import { References } from './components/References';
import { Footer } from './components/Footer';
import { ReadingProgress } from './components/ReadingProgress';

export default function App() {
  return (
    <>
      <ReadingProgress />
      <Header />
      <main>
        <Hero />
        <InteractiveStory />
        <LearningJourney />
        <FinalChallenge />
        <section className="closing-section" id="reflection">
          <div className="shell closing-inner">
            <span className="closing-kicker">بخش چهارم · مکث و تأمل</span>
            <h2>اگر فردا مدارس غیرحضوری شوند، آیا خانواده و محل کار برای تقسیم مسئولیت مراقبت آماده‌اند؟</h2>
            <p>چرا هزینه یک تصمیم عمومی باید به‌طور نابرابر بر دوش یک گروه از جامعه قرار بگیرد؟</p>
            <div className="closing-thread" aria-hidden="true"><span /><span /><span /></div>
            <strong>مراقبت یک مسئولیت مشترک است؛ نه وظیفه انحصاری مادران.</strong>
          </div>
        </section>
        <References />
      </main>
      <Footer />
    </>
  );
}
