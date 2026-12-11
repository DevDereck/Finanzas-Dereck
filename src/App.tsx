import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  Coffee,
  CreditCard,
  Ellipsis,
  FileText,
  Filter,
  House,
  LogOut,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  Utensils,
  Wallet,
  X,
} from "lucide-react";
import { hasSupabaseConfig, supabase } from "./lib/supabase";
import { CATEGORIES, type Category, type Expense, type Goal } from "./types";

const money = new Intl.NumberFormat("es-CR", {
  style: "currency",
  currency: "CRC",
  maximumFractionDigits: 2,
});

const categoryStyles: Record<Category, { icon: typeof ShoppingBag; color: string }> = {
  Comida: { icon: Utensils, color: "coral" },
  Transporte: { icon: ArrowRight, color: "blue" },
  Hogar: { icon: House, color: "violet" },
  Salud: { icon: ShieldCheck, color: "mint" },
  Ocio: { icon: Sparkles, color: "amber" },
  Compras: { icon: ShoppingBag, color: "blue" },
  Servicios: { icon: CreditCard, color: "violet" },
  Otros: { icon: Ellipsis, color: "slate" },
};

function todayLocal() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function monthStart() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-01`;
}

function sortExpenses(items: Expense[]) {
  return [...items].sort((a, b) => b.expense_date.localeCompare(a.expense_date) || b.created_at.localeCompare(a.created_at));
}

function displayDate(value: string) {
  return new Date(`${value}T12:00:00`).toLocaleDateString("es-CR", {
    day: "numeric",
    month: "short",
  });
}

function AuthScreen({ initialError = "" }: { initialError?: string }) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState(initialError);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setNotice("");
    setError("");
    const result = isRegister
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (result.error) {
      setError(result.error.message);
      return;
    }
    if (isRegister && !result.data.session) {
      setNotice("Revisa tu correo para confirmar tu cuenta y comenzar.");
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <a className="brand brand-light" href="#"><span className="brand-mark"><Wallet size={19} /></span>saldo<span className="brand-period">.</span></a>
        <div className="auth-aside-copy">
          <span className="eyebrow eyebrow-light"><Sparkles size={14} /> TU DINERO, MÁS CLARO</span>
          <h1>Un poco de claridad cambia <em>todo.</em></h1>
          <p>Un espacio tranquilo para entender tus gastos y sentirte bien con tus decisiones.</p>
        </div>
        <div className="auth-quote"><span>“</span><p>El primer paso para llegar a algún lugar es decidir que no vas a quedarte donde estás.</p><small>— J. P. Morgan</small></div>
        <span className="auth-copyright">Hecho para vivir con más calma</span>
      </section>
      <section className="auth-main">
        <div className="auth-mobile-brand"><a className="brand" href="#"><span className="brand-mark"><Wallet size={19} /></span>saldo<span className="brand-period">.</span></a></div>
        <div className="auth-form-wrap">
          <div className="auth-icon"><Wallet size={22} /></div>
          <span className="eyebrow">TU ESPACIO PERSONAL</span>
          <h2>{isRegister ? "Empieza con el pie derecho." : "Qué gusto verte."}</h2>
          <p className="auth-subtitle">{isRegister ? "Crea tu cuenta. Tus gastos estarán contigo en todos tus dispositivos." : "Inicia sesión y vuelve a tomar el control de tu dinero."}</p>
          <form onSubmit={submit} className="auth-form">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" type="email" autoComplete="email" placeholder="tu@correo.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <label htmlFor="password">Contraseña</label>
            <input id="password" type="password" autoComplete={isRegister ? "new-password" : "current-password"} minLength={6} placeholder="Al menos 6 caracteres" value={password} onChange={(event) => setPassword(event.target.value)} required />
            {error && <p className="form-message form-error">{error}</p>}
            {notice && <p className="form-message form-success">{notice}</p>}
            <button className="button button-dark auth-submit" type="submit" disabled={busy}>{busy ? "Un momento..." : isRegister ? "Crear mi cuenta" : "Iniciar sesión"} <ArrowRight size={17} /></button>
          </form>
          <p className="auth-switch">{isRegister ? "¿Ya tienes una cuenta?" : "¿Primera vez por aquí?"} <button type="button" onClick={() => { setIsRegister(!isRegister); setError(""); setNotice(""); }}>{isRegister ? "Inicia sesión" : "Crea tu cuenta"}</button></p>
          <p className="auth-privacy"><ShieldCheck size={14} /> Tus datos son privados y están protegidos.</p>
        </div>
      </section>
    </main>
  );
}

function SetupScreen() {
  return (
    <main className="setup-page">
      <div className="setup-card">
        <a className="brand" href="#"><span className="brand-mark"><Wallet size={19} /></span>saldo<span className="brand-period">.</span></a>
        <div className="setup-icon"><Settings2 size={26} /></div>
        <span className="eyebrow">CASI LISTO</span>
        <h1>Conecta tu espacio seguro.</h1>
        <p>Para guardar y sincronizar gastos entre tus dispositivos, configura tu proyecto gratuito de Supabase.</p>
        <ol className="setup-steps">
          <li><span>1</span><div><strong>Crea tu proyecto</strong><small>En <a href="https://supabase.com/dashboard" target="_blank" rel="noreferrer">supabase.com</a>, crea una base de datos.</small></div></li>
          <li><span>2</span><div><strong>Configura las variables</strong><small>Copia <code>.env.example</code> a <code>.env.local</code> y agrega tu URL y clave anon.</small></div></li>
          <li><span>3</span><div><strong>Crea la tabla</strong><small>Ejecuta el SQL de <code>supabase/schema.sql</code> en el SQL Editor.</small></div></li>
        </ol>
        <div className="setup-foot"><ShieldCheck size={16} /> Cada cuenta solo puede ver y editar sus propios gastos.</div>
      </div>
    </main>
  );
}

type ExpenseFormProps = {
  expense: Expense | null;
  goals: Goal[];
  onClose: () => void;
  onSave: (values: { title: string; category: Category; amount: number; expense_date: string; notes: string; goal_id: string | null }) => Promise<void>;
};

function ExpenseForm({ expense, goals, onClose, onSave }: ExpenseFormProps) {
  const [title, setTitle] = useState(expense?.title ?? "");
  const [category, setCategory] = useState<Category>(expense?.category ?? "Comida");
  const [amount, setAmount] = useState(expense ? String(expense.amount) : "");
  const [date, setDate] = useState(expense?.expense_date ?? todayLocal());
  const [notes, setNotes] = useState(expense?.notes ?? "");
  const [goalId, setGoalId] = useState(expense?.goal_id ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSave({ title: title.trim(), category, amount: Number(amount), expense_date: date, notes: notes.trim(), goal_id: goalId || null });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "No se pudo guardar el gasto.");
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="expense-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading"><div><span className="eyebrow">{expense ? "ACTUALIZA TUS CUENTAS" : "NUEVO MOVIMIENTO"}</span><h2 id="modal-title">{expense ? "Editar gasto" : "Añadir un gasto"}</h2></div><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={19} /></button></div>
        <form onSubmit={submit} className="expense-form">
          <label htmlFor="title">¿En qué gastaste?</label>
          <input id="title" autoFocus maxLength={80} placeholder="Ej. Café con amigos" value={title} onChange={(event) => setTitle(event.target.value)} required />
          <div className="form-row">
            <div><label htmlFor="amount">Cantidad</label><div className="amount-input"><span>₡</span><input id="amount" type="number" min="0.01" step="0.01" placeholder="0.00" value={amount} onChange={(event) => setAmount(event.target.value)} required /></div></div>
            <div><label htmlFor="date">Fecha</label><div className="date-input"><CalendarDays size={16} /><input id="date" type="date" value={date} onChange={(event) => setDate(event.target.value)} required /></div></div>
          </div>
          <label htmlFor="category">Categoría</label>
          <div className="select-wrap"><select id="category" value={category} onChange={(event) => setCategory(event.target.value as Category)}>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}</select><ChevronDown size={16} /></div>
          <label htmlFor="expense-goal">Objetivo <span className="optional">(opcional)</span></label>
          <div className="select-wrap"><select id="expense-goal" value={goalId} onChange={(event) => setGoalId(event.target.value)}><option value="">Sin objetivo</option>{goals.map((goal) => <option key={goal.id} value={goal.id}>{goal.name}</option>)}</select><ChevronDown size={16} /></div>
          {!goals.length && <p className="goal-field-hint">Crea un objetivo para poder asignarle gastos y seguir su presupuesto.</p>}
          <label htmlFor="notes">Nota <span className="optional">(opcional)</span></label>
          <textarea id="notes" rows={2} maxLength={240} placeholder="Agrega un detalle para recordarlo..." value={notes} onChange={(event) => setNotes(event.target.value)} />
          {error && <p className="form-message form-error">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancelar</button><button type="submit" className="button button-dark" disabled={busy}>{busy ? "Guardando..." : expense ? "Guardar cambios" : "Guardar gasto"} <Check size={16} /></button></div>
        </form>
      </section>
    </div>
  );
}

type GoalFormProps = {
  goal: Goal | null;
  onClose: () => void;
  onSave: (values: { name: string; budget: number }) => Promise<void>;
};

function GoalForm({ goal, onClose, onSave }: GoalFormProps) {
  const [name, setName] = useState(goal?.name ?? "");
  const [budget, setBudget] = useState(goal ? String(goal.budget) : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSave({ name: name.trim(), budget: Number(budget) });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "No se pudo guardar el objetivo.");
      setBusy(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="expense-modal" role="dialog" aria-modal="true" aria-labelledby="goal-modal-title">
        <div className="modal-heading"><div><span className="eyebrow">{goal ? "AJUSTA TU PLAN" : "UN PLAN PARA TI"}</span><h2 id="goal-modal-title">{goal ? "Editar objetivo" : "Nuevo objetivo"}</h2></div><button className="icon-button" onClick={onClose} aria-label="Cerrar"><X size={19} /></button></div>
        <form onSubmit={submit} className="expense-form">
          <label htmlFor="goal-name">Nombre del objetivo</label>
          <input id="goal-name" autoFocus maxLength={60} placeholder="Ej. Viaje, ahorro para emergencias" value={name} onChange={(event) => setName(event.target.value)} required />
          <label htmlFor="goal-budget">Presupuesto máximo</label>
          <div className="amount-input"><span>₡</span><input id="goal-budget" type="number" min="0.01" step="0.01" placeholder="0.00" value={budget} onChange={(event) => setBudget(event.target.value)} required /></div>
          <p className="goal-field-hint">Los gastos que asignes a este objetivo se restarán automáticamente del presupuesto.</p>
          {error && <p className="form-message form-error">{error}</p>}
          <div className="modal-actions"><button type="button" className="button button-quiet" onClick={onClose}>Cancelar</button><button type="submit" className="button button-dark" disabled={busy}>{busy ? "Guardando..." : goal ? "Guardar cambios" : "Crear objetivo"} <Check size={16} /></button></div>
        </form>
      </section>
    </div>
  );
}

function Dashboard() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [userEmail, setUserEmail] = useState("");
  const [loading, setLoading] = useState(true);
  const [authReady, setAuthReady] = useState(false);
  const [modalExpense, setModalExpense] = useState<Expense | null | undefined>(undefined);
  const [modalGoal, setModalGoal] = useState<Goal | null | undefined>(undefined);
  const [activeView, setActiveView] = useState<"overview" | "expenses" | "goals">("overview");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  const [monthFilter, setMonthFilter] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    async function load() {
      const { data: { session }, error: sessionError } = await supabase!.auth.getSession();
      if (!active) return;
      if (sessionError) setError(sessionError.message);
      if (!session) {
        setAuthReady(true);
        setLoading(false);
        return;
      }
      setUserEmail(session.user.email ?? "");
      const [expenseResult, goalResult] = await Promise.all([
        supabase!.from("expenses").select("*").order("expense_date", { ascending: false }).order("created_at", { ascending: false }),
        supabase!.from("goals").select("*").order("created_at", { ascending: false }),
      ]);
      if (!active) return;
      const loadErrors = [expenseResult.error, goalResult.error].filter((queryError) => queryError !== null);
      if (loadErrors.length) setError(loadErrors.map((queryError) => queryError.message).join(" "));
      if (!expenseResult.error) setExpenses((expenseResult.data ?? []) as Expense[]);
      if (!goalResult.error) setGoals((goalResult.data ?? []) as Goal[]);
      setLoading(false);
      setAuthReady(true);
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  const visibleExpenses = useMemo(() => {
    const needle = search.trim().toLocaleLowerCase("es-MX");
    return expenses.filter((expense) => {
      const matchesSearch = !needle || `${expense.title} ${expense.category} ${expense.notes ?? ""}`.toLocaleLowerCase("es-MX").includes(needle);
      return matchesSearch && (categoryFilter === "Todas" || expense.category === categoryFilter) && (!monthFilter || expense.expense_date >= monthStart());
    });
  }, [expenses, search, categoryFilter, monthFilter]);

  const monthExpenses = useMemo(() => expenses.filter((expense) => expense.expense_date >= monthStart()), [expenses]);
  const monthTotal = monthExpenses.reduce((total, expense) => total + Number(expense.amount), 0);
  const average = monthExpenses.length ? monthTotal / monthExpenses.length : 0;
  const categoryTotals = useMemo(() => {
    const totals = new Map<Category, number>();
    monthExpenses.forEach((expense) => totals.set(expense.category, (totals.get(expense.category) ?? 0) + Number(expense.amount)));
    return [...totals.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4);
  }, [monthExpenses]);
  const goalSpending = useMemo(() => {
    const totals = new Map<string, { amount: number; count: number }>();
    expenses.forEach((expense) => {
      if (!expense.goal_id) return;
      const current = totals.get(expense.goal_id) ?? { amount: 0, count: 0 };
      totals.set(expense.goal_id, { amount: current.amount + Number(expense.amount), count: current.count + 1 });
    });
    return totals;
  }, [expenses]);
  const goalNames = useMemo(() => new Map(goals.map((goal) => [goal.id, goal.name])), [goals]);
  const maxCategory = Math.max(1, ...categoryTotals.map(([, amount]) => amount));
  const currentMonth = new Intl.DateTimeFormat("es-CR", { month: "long", year: "numeric" }).format(new Date());
  const firstName = userEmail.split("@")[0] || "amigo";

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function saveExpense(values: { title: string; category: Category; amount: number; expense_date: string; notes: string; goal_id: string | null }) {
    if (!supabase) throw new Error("No hay conexión con la base de datos.");
    if (modalExpense) {
      const { data, error: updateError } = await supabase.from("expenses").update({
        title: values.title,
        category: values.category,
        amount: values.amount,
        expense_date: values.expense_date,
        notes: values.notes || null,
        goal_id: values.goal_id,
      }).eq("id", modalExpense.id).select().single();
      if (updateError) throw updateError;
      setExpenses((current) => sortExpenses(current.map((item) => item.id === modalExpense.id ? data as Expense : item)));
      setToast("Cambios guardados");
    } else {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Tu sesión terminó. Vuelve a iniciar sesión.");
      const { data, error: insertError } = await supabase.from("expenses").insert({
        ...values,
        notes: values.notes || null,
        user_id: user.id,
      }).select().single();
      if (insertError) throw insertError;
      setExpenses((current) => sortExpenses([...current, data as Expense]));
      setToast("Gasto guardado con éxito");
    }
    setModalExpense(undefined);
  }

  async function saveGoal(values: { name: string; budget: number }) {
    if (!supabase) throw new Error("No hay conexión con la base de datos.");
    if (!values.name || !Number.isFinite(values.budget) || values.budget <= 0) {
      throw new Error("Escribe un nombre y un presupuesto mayor que cero.");
    }
    if (modalGoal) {
      const { data, error: updateError } = await supabase.from("goals").update({
        name: values.name,
        budget: values.budget,
      }).eq("id", modalGoal.id).select().single();
      if (updateError) throw updateError;
      setGoals((current) => current.map((item) => item.id === modalGoal.id ? data as Goal : item));
      setToast("Objetivo actualizado");
    } else {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Tu sesión terminó. Vuelve a iniciar sesión.");
      const { data, error: insertError } = await supabase.from("goals").insert({
        ...values,
        user_id: user.id,
      }).select().single();
      if (insertError) throw insertError;
      setGoals((current) => [data as Goal, ...current]);
      setToast("Objetivo creado");
    }
    setModalGoal(undefined);
  }

  async function deleteGoal(goal: Goal) {
    if (!supabase) return;
    const linkedExpenses = expenses.filter((expense) => expense.goal_id === goal.id).length;
    const message = linkedExpenses
      ? `¿Eliminar "${goal.name}"? Sus ${linkedExpenses} gastos seguirán guardados, pero ya no pertenecerán a un objetivo.`
      : `¿Eliminar "${goal.name}"? Esta acción no se puede deshacer.`;
    if (!window.confirm(message)) return;
    const { error: deleteError } = await supabase.from("goals").delete().eq("id", goal.id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setGoals((current) => current.filter((item) => item.id !== goal.id));
    setExpenses((current) => current.map((expense) => expense.goal_id === goal.id ? { ...expense, goal_id: null } : expense));
    setToast("Objetivo eliminado");
  }

  async function deleteExpense(expense: Expense) {
    if (!supabase) return;
    if (!window.confirm(`¿Eliminar "${expense.title}"? Esta acción no se puede deshacer.`)) return;
    const { error: deleteError } = await supabase.from("expenses").delete().eq("id", expense.id);
    if (deleteError) {
      setError(deleteError.message);
      return;
    }
    setExpenses((current) => current.filter((item) => item.id !== expense.id));
    setToast("Gasto eliminado");
  }

  if (!authReady || loading) {
    return <main className="loading-page"><div className="loading-mark"><Wallet size={22} /></div><div className="loading-line" /><p>Preparando tu espacio...</p></main>;
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><Wallet size={19} /></span>saldo<span className="brand-period">.</span></a>
        <div className="sidebar-label">TU ESPACIO</div>
        <button className={`nav-item ${activeView === "overview" ? "nav-active" : ""}`} onClick={() => setActiveView("overview")}><span className="nav-icon"><House size={18} /></span>Resumen</button>
        <button className={`nav-item ${activeView === "expenses" ? "nav-active" : ""}`} onClick={() => { setActiveView("expenses"); setCategoryFilter("Todas"); setMonthFilter(false); }}><span className="nav-icon"><FileText size={18} /></span>Movimientos<span className="nav-count">{expenses.length}</span></button>
        <button className={`nav-item ${activeView === "goals" ? "nav-active" : ""}`} onClick={() => setActiveView("goals")}><span className="nav-icon"><Target size={18} /></span>Objetivos<span className="nav-count">{goals.length}</span></button>
        <div className="sidebar-label category-label">CATEGORÍAS</div>
        {CATEGORIES.slice(0, 5).map((category) => {
          const Icon = categoryStyles[category].icon;
          return <button key={category} className={`nav-item nav-category ${categoryFilter === category ? "nav-selected" : ""}`} onClick={() => { setActiveView("expenses"); setCategoryFilter(categoryFilter === category ? "Todas" : category); }}><span className={`category-dot ${categoryStyles[category].color}`}><Icon size={14} /></span>{category}</button>;
        })}
        <div className="sidebar-bottom">
          <div className="sidebar-tip"><span className="tip-spark"><Sparkles size={16} /></span><strong>Un paso a la vez</strong><p>Pequeños hábitos hoy, más tranquilidad mañana.</p></div>
          <div className="profile-wrap">
            <button className="profile-button" onClick={() => setMenuOpen(!menuOpen)}><span className="avatar">{firstName.slice(0, 1).toUpperCase()}</span><span className="profile-copy"><strong>{firstName}</strong><small>Cuenta personal</small></span><ChevronDown size={15} /></button>
            {menuOpen && <button className="signout-menu" onClick={async () => { await supabase?.auth.signOut(); setMenuOpen(false); }}><LogOut size={15} />Cerrar sesión</button>}
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb"><span>Mi espacio</span><span className="breadcrumb-slash">/</span><strong>{activeView === "goals" ? "Objetivos" : activeView === "expenses" ? "Movimientos" : "Resumen"}</strong></div>
          <div className="topbar-right"><span className="sync-status"><span className="sync-dot" />Todo sincronizado</span><span className="topbar-divider" /><button className="help-button" title="Tus gastos se guardan en la nube y se sincronizan entre dispositivos."><CircleHelp size={18} /></button><span className="avatar top-avatar">{firstName.slice(0, 1).toUpperCase()}</span></div>
        </header>
        <div className="dashboard-content">
          <section className="welcome-row">
            <div>
              <span className="eyebrow">{activeView === "goals" ? "PLANEA CON INTENCIÓN" : activeView === "expenses" ? "TU HISTORIAL" : "TU RESUMEN FINANCIERO"}</span>
              <h1>{activeView === "overview" ? <>Hola, {firstName}<span className="wave"> ✳</span></> : activeView === "goals" ? "Tus objetivos" : "Tus movimientos"}</h1>
              <p>{activeView === "goals" ? "Define un límite y mira cuánto presupuesto te queda al asignar gastos." : activeView === "expenses" ? "Busca y revisa todos los gastos que has registrado." : "Así se mueve tu dinero este mes. Un paso a la vez."}</p>
            </div>
            {activeView === "goals"
              ? <button className="button button-dark add-button" onClick={() => setModalGoal(null)}><Plus size={18} />Nuevo objetivo</button>
              : <button className="button button-dark add-button" onClick={() => setModalExpense(null)}><Plus size={18} />Añadir gasto</button>}
          </section>

          {error && <div className="error-banner"><span>{error}</span><button onClick={() => setError("")} aria-label="Cerrar"><X size={16} /></button></div>}

          {activeView === "overview" && <>
          <section className="summary-grid">
            <article className="summary-card total-card">
              <div className="summary-card-top"><span className="summary-icon total-icon"><Wallet size={18} /></span><span className="summary-caption">ESTE MES</span><span className="summary-menu"><Ellipsis size={19} /></span></div>
              <div className="summary-amount">{money.format(monthTotal)}</div>
              <div className="summary-foot"><span className="foot-indicator"><CalendarDays size={13} /></span><span className="capitalize">{currentMonth}</span><span className="muted-foot">· {monthExpenses.length} {monthExpenses.length === 1 ? "movimiento" : "movimientos"}</span></div>
              <div className="total-orbit orbit-one" /><div className="total-orbit orbit-two" />
            </article>
            <article className="summary-card">
              <div className="summary-card-top"><span className="summary-icon average-icon"><ArrowDownLeft size={18} /></span><span className="summary-caption">GASTO PROMEDIO</span></div>
              <div className="summary-amount">{money.format(average)}</div>
              <div className="summary-foot"><span className="neutral-trend"><ArrowDownLeft size={13} /></span><span className="muted-foot">por movimiento este mes</span></div>
            </article>
            <article className="summary-card">
              <div className="summary-card-top"><span className="summary-icon count-icon"><FileText size={17} /></span><span className="summary-caption">MOVIMIENTOS</span></div>
              <div className="summary-amount">{String(monthExpenses.length).padStart(2, "0")}<span className="count-unit"> gastos</span></div>
              <div className="summary-foot"><span className="count-dots"><i /><i /><i /></span><span className="muted-foot">registrados este mes</span></div>
            </article>
          </section>

          <section className="insights-grid">
            <article className="panel category-panel">
              <div className="panel-heading"><div><span className="eyebrow">A DÓNDE VA</span><h2>Tus categorías</h2></div><button className="period-pill" onClick={() => setMonthFilter(!monthFilter)}>{monthFilter ? "Este mes" : "Este mes"}<ChevronDown size={14} /></button></div>
              {categoryTotals.length ? <div className="category-list">{categoryTotals.map(([category, amount]) => {
                const Icon = categoryStyles[category].icon;
                return <div className="category-row" key={category}><span className={`category-icon ${categoryStyles[category].color}`}><Icon size={16} /></span><div className="category-detail"><div className="category-label-row"><strong>{category}</strong><span>{money.format(amount)}</span></div><div className="progress-track"><div className={`progress-fill ${categoryStyles[category].color}`} style={{ width: `${Math.max(5, amount / maxCategory * 100)}%` }} /></div></div></div>;
              })}</div> : <div className="empty-categories"><span className="empty-icon"><Sparkles size={19} /></span><strong>Tu primera categoría empieza aquí</strong><span>Agrega un gasto para ver tus hábitos.</span></div>}
              <button className="panel-link" onClick={() => { setCategoryFilter("Todas"); setMonthFilter(true); }}>Ver gastos de este mes <ArrowRight size={15} /></button>
            </article>

            <article className="panel insight-card">
              <div className="insight-decoration"><div className="insight-ring ring-a" /><div className="insight-ring ring-b" /><div className="insight-ring ring-c" /><span><Sparkles size={17} /></span></div>
              <span className="eyebrow">UN MOMENTO PARA TI</span>
              <h2>Vas construyendo<br />buenos hábitos.</h2>
              <p>Registrar lo que gastas es el primer paso para decidir con intención.</p>
              <div className="insight-signature"><span className="signature-line" /> Un día a la vez</div>
            </article>
          </section>
          </>}

          {activeView === "goals" && <section className="goals-grid" aria-label="Objetivos y presupuestos">
            {goals.length ? goals.map((goal) => {
              const progress = goalSpending.get(goal.id) ?? { amount: 0, count: 0 };
              const budget = Number(goal.budget);
              const remaining = Math.max(0, budget - progress.amount);
              const percent = Math.min(100, progress.amount / budget * 100);
              return <article className={`goal-card ${progress.amount > budget ? "goal-card-over" : ""}`} key={goal.id}>
                <div className="goal-card-header">
                  <div className="goal-title-wrap"><span className="goal-icon"><Target size={18} /></span><div><span className="eyebrow">OBJETIVO</span><h2>{goal.name}</h2></div></div>
                  <div className="goal-actions"><button aria-label={`Editar objetivo ${goal.name}`} title="Editar objetivo" onClick={() => setModalGoal(goal)}><Settings2 size={16} /></button><button aria-label={`Eliminar objetivo ${goal.name}`} title="Eliminar objetivo" onClick={() => void deleteGoal(goal)}><X size={16} /></button></div>
                </div>
                <div className="goal-balance"><div><span>Te queda</span><strong>{money.format(remaining)}</strong></div><span className="goal-budget">de {money.format(budget)}</span></div>
                <div className="goal-progress-track" role="progressbar" aria-label={`Presupuesto usado en ${goal.name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} aria-valuetext={`${money.format(progress.amount)} de ${money.format(budget)} utilizados`}><div className="goal-progress-fill" style={{ width: `${percent}%` }} /></div>
                <div className="goal-card-footer"><span>{money.format(progress.amount)} gastado</span><span>{progress.count} {progress.count === 1 ? "gasto asignado" : "gastos asignados"}</span></div>
                {progress.amount > budget && <p className="goal-over-message">Presupuesto excedido por {money.format(progress.amount - budget)}</p>}
              </article>;
            }) : <div className="goals-empty"><span className="goal-icon"><Target size={20} /></span><strong>Aún no tienes objetivos</strong><p>Crea uno con un presupuesto máximo y asígnale gastos para ver cuánto te queda.</p><button className="button button-dark" onClick={() => setModalGoal(null)}><Plus size={17} />Crear mi primer objetivo</button></div>}
          </section>}

          {activeView !== "goals" && <section className="panel transactions-panel">
            <div className="transactions-heading">
              <div><span className="eyebrow">{activeView === "expenses" ? "TODOS TUS GASTOS" : "TU ACTIVIDAD"}</span><h2>{activeView === "expenses" ? "Todos los movimientos" : "Últimos movimientos"} <span className="heading-count">{visibleExpenses.length}</span></h2></div>
              <div className="transaction-controls">
                <label className="search-box"><Search size={16} /><input aria-label="Buscar gastos" placeholder="Buscar..." value={search} onChange={(event) => setSearch(event.target.value)} />{search && <button onClick={() => setSearch("")} aria-label="Limpiar búsqueda"><X size={13} /></button>}</label>
                <label className="filter-select"><Filter size={15} /><select aria-label="Filtrar por categoría" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}><option value="Todas">Todas</option>{CATEGORIES.map((category) => <option key={category}>{category}</option>)}</select><ChevronDown size={13} /></label>
              </div>
            </div>
            {visibleExpenses.length ? <div className="table-scroll"><table><thead><tr><th>DESCRIPCIÓN</th><th>CATEGORÍA</th><th>FECHA</th><th className="amount-column">CANTIDAD</th><th className="actions-column" aria-label="Acciones" /></tr></thead><tbody>{visibleExpenses.map((expense) => {
              const style = categoryStyles[expense.category] ?? categoryStyles.Otros;
              const Icon = style.icon;
              return <tr key={expense.id}><td><div className="expense-title-cell"><span className={`expense-icon ${style.color}`}><Icon size={16} /></span><span><strong>{expense.title}</strong>{expense.notes && <small>{expense.notes}</small>}{expense.goal_id && goalNames.has(expense.goal_id) && <small className="expense-goal-tag"><Target size={11} />{goalNames.get(expense.goal_id)}</small>}</span></div></td><td><span className={`category-badge ${style.color}`}><i />{expense.category}</span></td><td className="date-cell">{displayDate(expense.expense_date)}</td><td className="amount-cell">{money.format(Number(expense.amount))}</td><td><div className="row-actions"><button title="Editar gasto" aria-label={`Editar ${expense.title}`} onClick={() => setModalExpense(expense)}><Settings2 size={15} /></button><button title="Eliminar gasto" aria-label={`Eliminar ${expense.title}`} onClick={() => void deleteExpense(expense)}><X size={15} /></button></div></td></tr>;
            })}</tbody></table></div> : <div className="empty-transactions"><span className="empty-illustration"><Coffee size={23} /></span><strong>{expenses.length ? "No encontramos movimientos" : "Un comienzo tranquilo"}</strong><p>{expenses.length ? "Prueba con otra búsqueda o categoría." : "Tus gastos aparecerán aquí cuando registres el primero."}</p>{!expenses.length && <button className="button button-outline" onClick={() => setModalExpense(null)}><Plus size={16} />Añadir primer gasto</button>}</div>}
            <div className="table-footer"><span>Mostrando {visibleExpenses.length} de {expenses.length} movimientos</span><button onClick={() => { setSearch(""); setCategoryFilter("Todas"); setMonthFilter(false); }}>Limpiar filtros <ArrowUpRight size={13} /></button></div>
          </section>}
          <footer className="dashboard-footer"><span>Un poco más de claridad, cada día.</span><span>Hecho con <span className="footer-heart">♥</span> para ti</span></footer>
        </div>
      </section>

      <nav className="mobile-nav"><button className={activeView === "overview" ? "mobile-nav-active" : ""} onClick={() => setActiveView("overview")}><House size={19} /><span>Inicio</span></button><button className={activeView === "expenses" ? "mobile-nav-active" : ""} onClick={() => { setActiveView("expenses"); setCategoryFilter("Todas"); setMonthFilter(false); }}><FileText size={19} /><span>Gastos</span></button><button className="mobile-add" onClick={() => setModalExpense(null)} aria-label="Añadir gasto"><Plus size={21} /></button><button className={activeView === "goals" ? "mobile-nav-active" : ""} onClick={() => setActiveView("goals")}><Target size={19} /><span>Objetivos</span></button><button onClick={async () => { await supabase?.auth.signOut(); }}><LogOut size={19} /><span>Salir</span></button></nav>
      {modalExpense !== undefined && <ExpenseForm expense={modalExpense} goals={goals} onClose={() => setModalExpense(undefined)} onSave={saveExpense} />}
      {modalGoal !== undefined && <GoalForm goal={modalGoal} onClose={() => setModalGoal(undefined)} onSave={saveGoal} />}
      {toast && <div className="toast"><span><Check size={15} /></span>{toast}</div>}
    </main>
  );
}

export default function App() {
  const [session, setSession] = useState<boolean | null>(null);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    void supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) setAuthError(error.message);
      setSession(Boolean(data.session));
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      if (active) setSession(Boolean(currentSession));
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  if (!hasSupabaseConfig) return <SetupScreen />;
  if (session === null) return <main className="loading-page"><div className="loading-mark"><Wallet size={22} /></div><div className="loading-line" /><p>Preparando tu espacio...</p></main>;
  return session ? <Dashboard /> : <AuthScreen initialError={authError} />;
}
