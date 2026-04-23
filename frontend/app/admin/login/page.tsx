"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";

import { loginRequest } from "@/lib/api";
import { setStoredToken } from "@/lib/auth";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@kanggao.local");
  const [password, setPassword] = useState("ChangeMe123!");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  return (
    <main className="login-shell">
      <section className="login-card">
        <h1>管理员登录</h1>
        <div className="admin-form is-single">
          <label className="admin-field">
            <span>邮箱</span>
            <input className="admin-input" onChange={(event) => setEmail(event.target.value)} value={email} />
          </label>
          <label className="admin-field">
            <span>密码</span>
            <input
              className="admin-input"
              onChange={(event) => setPassword(event.target.value)}
              type="password"
              value={password}
            />
          </label>
          {message && <p className="admin-message">{message}</p>}
          <div className="admin-actions">
            <button
              className="admin-action is-solid"
              disabled={busy}
              onClick={() => {
                setBusy(true);
                void loginRequest(email, password)
                  .then((result) => {
                    setStoredToken(result.access_token);
                    startTransition(() => router.replace("/admin"));
                  })
                  .catch((error) => setMessage(error instanceof Error ? error.message : "登录失败"))
                  .finally(() => setBusy(false));
              }}
              type="button"
            >
              {busy ? "登录中..." : "登录"}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
