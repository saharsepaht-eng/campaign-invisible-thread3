import { useEffect, useState, type FormEvent } from 'react';
import { Reveal } from './Reveal';

type TaskEntry = {
  id: string;
  task: string;
  remembers: string;
  plans: string;
  does: string;
  follows: string;
  transferred: boolean;
};

const STORAGE_KEY = 'campaign-invisible-thread-weekly-challenge-v1';

function loadTasks(): TaskEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as TaskEntry[]) : [];
  } catch {
    return [];
  }
}

export function FinalChallenge() {
  const [tasks, setTasks] = useState<TaskEntry[]>(loadTasks);
  const [newTask, setNewTask] = useState('');
  const [showInfo, setShowInfo] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // The activity remains usable for the current session if local storage is unavailable.
    }
  }, [tasks]);

  const addTask = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const task = newTask.trim();
    if (!task) return;
    setTasks((current) => [...current, {
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      task,
      remembers: '',
      plans: '',
      does: '',
      follows: '',
      transferred: false,
    }]);
    setNewTask('');
  };

  const updateTask = (id: string, key: keyof Omit<TaskEntry, 'id'>, value: string | boolean) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, [key]: value } : task));
  };

  const removeTask = (id: string) => setTasks((current) => current.filter((task) => task.id !== id));
  const resetTasks = () => {
    if (window.confirm('همه یادداشت‌های این تمرین از این مرورگر پاک شوند؟')) setTasks([]);
  };

  const transferredCount = tasks.filter((task) => task.transferred).length;

  return (
    <section className="challenge-section section-space" id="challenge">
      <div className="shell challenge-shell">
        <Reveal className="challenge-heading">
          <div className="eyebrow"><span>بخش سوم</span><i /> تمرین یک‌هفته‌ای</div>
          <h2>یک هفته، <em>یک تغییر!</em></h2>
          <p>این هفته کارهای مراقبتی خانه را یادداشت کن. ببین چه کسی به یاد می‌آورد، برنامه‌ریزی می‌کند، انجام می‌دهد و پیگیری می‌کند.</p>
        </Reveal>

        <Reveal className="challenge-instructions">
          <div className="challenge-step"><span>۱</span><div><b>یک مسئولیت را بنویس</b><small>مثلاً آماده کردن ناهار یا پیگیری تکالیف.</small></div></div>
          <div className="challenge-step"><span>۲</span><div><b>چهار نقش را مشخص کن</b><small>یادآوری، برنامه‌ریزی، اجرا و پیگیری.</small></div></div>
          <div className="challenge-step"><span>۳</span><div><b>یک مسئولیت را کامل جابه‌جا کن</b><small>از فکر کردن تا انجام دادن و پیگیری.</small></div></div>
        </Reveal>

        <Reveal className="challenge-workspace">
          <div className="challenge-workspace-head"><div><span className="workspace-label">دفترچه تمرین شخصی</span><h3>نقشه کارهای مراقبتی خانه</h3></div><span className="local-badge"><i /> فقط روی همین دستگاه</span></div>
          <form className="add-task-form" onSubmit={addTask}>
            <label htmlFor="new-care-task">یک مسئولیت مراقبتی اضافه کن</label>
            <div className="add-task-row"><input id="new-care-task" value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="مثلاً آماده کردن وسایل مدرسه" maxLength={100} /><button className="button button-primary" type="submit" disabled={!newTask.trim()}>افزودن <span aria-hidden="true">＋</span></button></div>
          </form>

          {tasks.length === 0 ? (
            <div className="challenge-empty"><span aria-hidden="true">✳</span><b>هنوز مسئولیتی ثبت نشده است.</b><p>با یک کار کوچک شروع کن؛ لازم نیست همه چیز را یک‌باره بنویسی.</p></div>
          ) : (
            <div className="task-list">
              {tasks.map((task, index) => (
                <article className="task-entry" key={task.id}>
                  <div className="task-entry-head"><div><span>مسئولیت ۰{index + 1}</span><b>{task.task}</b></div><button className="remove-task" type="button" onClick={() => removeTask(task.id)} aria-label={`حذف ${task.task}`}>×</button></div>
                  <div className="task-fields">
                    <label>چه کسی به یاد می‌آورد؟<input value={task.remembers} onChange={(event) => updateTask(task.id, 'remembers', event.target.value)} placeholder="نام یا نقش" /></label>
                    <label>چه کسی برنامه‌ریزی می‌کند؟<input value={task.plans} onChange={(event) => updateTask(task.id, 'plans', event.target.value)} placeholder="نام یا نقش" /></label>
                    <label>چه کسی انجام می‌دهد؟<input value={task.does} onChange={(event) => updateTask(task.id, 'does', event.target.value)} placeholder="نام یا نقش" /></label>
                    <label>چه کسی پیگیری می‌کند؟<input value={task.follows} onChange={(event) => updateTask(task.id, 'follows', event.target.value)} placeholder="نام یا نقش" /></label>
                  </div>
                  <label className="transfer-check"><input type="checkbox" checked={task.transferred} onChange={(event) => updateTask(task.id, 'transferred', event.target.checked)} /><span>این مسئولیت را از برنامه‌ریزی تا اجرا و پیگیری، کامل جابه‌جا کردیم.</span></label>
                </article>
              ))}
            </div>
          )}

          <div className="challenge-summary"><div><strong>{tasks.length}</strong><span>مسئولیت ثبت‌شده</span></div><div><strong>{transferredCount}</strong><span>مسئولیت جابه‌جا‌شده</span></div><button className="reset-button" type="button" onClick={resetTasks} disabled={tasks.length === 0}>پاک کردن همه</button></div>
          <button className="privacy-toggle" type="button" onClick={() => setShowInfo((value) => !value)} aria-expanded={showInfo}>{showInfo ? 'بستن توضیحات' : 'یادداشت درباره حریم خصوصی'} <span aria-hidden="true">{showInfo ? '−' : '+'}</span></button>
          {showInfo && <p className="privacy-note">یادداشت‌های این تمرین فقط در حافظه مرورگر همین دستگاه ذخیره می‌شوند و به هیچ سرور یا حساب کاربری ارسال نمی‌شوند. با پاک کردن داده‌های مرورگر ممکن است این یادداشت‌ها حذف شوند.</p>}
        </Reveal>
      </div>
    </section>
  );
}
