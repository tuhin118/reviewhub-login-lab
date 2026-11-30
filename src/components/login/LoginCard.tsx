import { useState, type FormEvent, type ReactNode } from "react";
import { Eye, EyeOff, Lock, PencilLine, RefreshCcw, User, LogIn, ChevronRight, ShieldCheck } from "lucide-react";
import { GitHubIcon, GoogleIcon, MailSolidIcon } from "./icons";

export type AuthTab = "login" | "register" | "forgot";

const DEMO_NOTICE = "Demo interface — sign-in is not connected yet.";

function Field({
  icon,
  label,
  type,
  autoComplete,
  value,
  onChange,
  trailing,
}: {
  icon: ReactNode;
  label: string;
  type: string;
  autoComplete: string;
  value: string;
  onChange: (v: string) => void;
  trailing?: ReactNode;
}) {
  return (
    <label className="rh-field">
      <span className="rh-field-icon">{icon}</span>
      <span className="sr-only">{label}</span>
      <input
        className="rh-input"
        type={type}
        placeholder={label}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {trailing}
    </label>
  );
}

function PasswordField({ label, value, onChange, autoComplete }: { label: string; value: string; onChange: (v: string) => void; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <Field
      icon={<Lock className="rh-icon-lock" />}
      label={label}
      type={show ? "text" : "password"}
      autoComplete={autoComplete}
      value={value}
      onChange={onChange}
      trailing={
        <button
          type="button"
          className="rh-eye"
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          onClick={(e) => {
            e.preventDefault();
            setShow((s) => !s);
          }}
        >
          {show ? <Eye /> : <EyeOff />}
        </button>
      }
    />
  );
}

function PrimaryButton({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <button type="submit" className="rh-primary">
      <span className="rh-primary-inner">
        {icon}
        <span>{children}</span>
        <span className="rh-primary-stripes" aria-hidden="true" />
      </span>
    </button>
  );
}

export function LoginCard({ tab, onTab }: { tab: AuthTab; onTab: (t: AuthTab) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState("");
  const [remember, setRemember] = useState(false);
  const [message, setMessage] = useState<{ kind: "error" | "info"; text: string } | null>(null);

  const switchTab = (t: AuthTab) => {
    setMessage(null);
    onTab(t);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (tab === "register" && !name.trim()) return setMessage({ kind: "error", text: "Enter your name." });
    if (!emailOk) return setMessage({ kind: "error", text: "Enter a valid email address." });
    if (tab !== "forgot" && password.length < 6)
      return setMessage({ kind: "error", text: "Password must be at least 6 characters." });
    if (tab === "register" && password !== confirm)
      return setMessage({ kind: "error", text: "Passwords do not match." });
    setMessage({ kind: "info", text: DEMO_NOTICE });
  };

  const tabs: { key: AuthTab; label: string; icon: ReactNode }[] = [
    { key: "login", label: "Login", icon: <User className="rh-icon-fill" /> },
    { key: "register", label: "Register", icon: <PencilLine /> },
    { key: "forgot", label: "Forgot Password", icon: <RefreshCcw /> },
  ];

  const heading =
    tab === "login" ? (
      <>Welcome <em>Back!</em></>
    ) : tab === "register" ? (
      <>Create <em>Account</em></>
    ) : (
      <>Reset <em>Password</em></>
    );
  const sub =
    tab === "login"
      ? "Login to continue your journey"
      : tab === "register"
        ? "Join ReviewHub and start reviewing"
        : "We'll send a reset link to your email";

  return (
    <section className="rh-card-wrap" aria-label="Account">
      <div className="rh-card">
        <div className="rh-card-inner">
          <div className="rh-tabs" role="tablist" aria-label="Account options">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                className={`rh-tab rh-tab-${t.key}`}
                onClick={() => switchTab(t.key)}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <h1 className="rh-heading">{heading}</h1>
          <p className="rh-sub">
            <span>{sub}</span>
          </p>

          <form className="rh-form" onSubmit={submit} noValidate>
            {tab === "register" && (
              <Field icon={<User className="rh-icon-fill" />} label="Full Name" type="text" autoComplete="name" value={name} onChange={setName} />
            )}
            <Field icon={<MailSolidIcon />} label="Email Address" type="email" autoComplete="email" value={email} onChange={setEmail} />
            {tab !== "forgot" && (
              <PasswordField
                label="Password"
                value={password}
                onChange={setPassword}
                autoComplete={tab === "login" ? "current-password" : "new-password"}
              />
            )}
            {tab === "register" && (
              <PasswordField label="Confirm Password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
            )}

            {tab === "login" && (
              <div className="rh-row">
                <label className="rh-check">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  <span className="rh-check-box" aria-hidden="true" />
                  <span>Remember Me</span>
                </label>
                <button type="button" className="rh-link" onClick={() => switchTab("forgot")}>
                  Forgot Password? <ChevronRight />
                </button>
              </div>
            )}

            <PrimaryButton icon={<LogIn />}>
              {tab === "login" ? "Login" : tab === "register" ? "Register" : "Send Link"}
            </PrimaryButton>

            {message && (
              <p role="status" className={`rh-msg rh-msg-${message.kind}`}>
                {message.text}
              </p>
            )}
          </form>

          <div className="rh-or">
            <span>OR</span>
          </div>

          <div className="rh-social">
            <button type="button" className="rh-social-btn" onClick={() => setMessage({ kind: "info", text: DEMO_NOTICE })}>
              <GoogleIcon className="rh-social-icon" />
              <span>Continue with Google</span>
            </button>
            <button type="button" className="rh-social-btn" onClick={() => setMessage({ kind: "info", text: DEMO_NOTICE })}>
              <GitHubIcon className="rh-social-icon rh-gh" />
              <span>Continue with GitHub</span>
            </button>
          </div>
        </div>
      </div>

      <footer className="rh-footer">
        <span className="rh-footer-item">
          <ShieldCheck />
          Secure &amp; Trusted
        </span>
        <span className="rh-footer-sep" aria-hidden="true" />
        <span className="rh-footer-item">
          Powered by <strong>ReviewHub</strong>
        </span>
      </footer>
    </section>
  );
}
