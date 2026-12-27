"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "login" | "register";
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [login, setLogin] = useState(""); const [password, setPassword] = useState("");
  const [email, setEmail] = useState(""); const [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault(); setError("");
    if (mode === "register") {
      if (!login || !email || password.length < 8) return setError("Preencha login, e-mail e senha com pelo menos 8 caracteres.");
      const users = JSON.parse(localStorage.getItem("ltg_users") || "[]");
      if (users.some((u: {login:string}) => u.login === login)) return setError("Este login já está cadastrado.");
      users.push({ login, email, password, role: "user" }); localStorage.setItem("ltg_users", JSON.stringify(users));
      router.push("/login?created=1"); return;
    }
    const users = JSON.parse(localStorage.getItem("ltg_users") || "[]");
    const found = users.find((u: {login:string;password:string}) => u.login === login && u.password === password);
    const admin = login === "admin" && password === "admin123456";
    if (!found && !admin) return setError("Login ou senha inválidos. Para teste: admin / admin123456.");
    localStorage.setItem("ltg_session", JSON.stringify({ login, role: admin ? "admin" : "user" }));
    router.push(admin ? "/admin" : "/dashboard");
  }
  return <main className="auth-page"><div className="auth-card"><img src="/images/live-to-give-logo.png" alt="Live to Give" className="auth-logo" /><h1>{mode === "login" ? "Entrar" : "Criar minha conta"}</h1><p>{mode === "login" ? "Acesse seu espaço na comunidade." : "Cadastre-se para participar da comunidade."}</p><form onSubmit={submit}>{mode === "register" && <label>E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></label>}<label>Login<input value={login} onChange={e=>setLogin(e.target.value.toLowerCase())} required /></label><label>Senha<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></label>{error && <div className="error">{error}</div>}<button className="button" type="submit">{mode === "login" ? "Entrar" : "Criar conta"}</button></form><a href={mode === "login" ? "/cadastro" : "/login"}>{mode === "login" ? "Ainda não tenho conta" : "Já tenho uma conta"}</a><br/><a href="/">Voltar para a página inicial</a></div></main>;
}
