"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DashboardNav({ admin = false }: { admin?: boolean }) {
  const router = useRouter(); const [open, setOpen] = useState<string | null>(null);
  const menu = (name: string, items: string[]) => <div className="nav-menu"><button onClick={()=>setOpen(open===name?null:name)}>{name}⌄</button>{open===name && <div className="nav-dropdown">{items.map(item=><button key={item} onClick={()=>setOpen(null)}>{item}</button>)}</div>}</div>;
  return <header className="legacy-nav"><button onClick={()=>router.push(admin?"/admin":"/dashboard")}>◉ DashBoard</button>{admin ? <>{menu("♟ Admin", ["Simular (GH)","Pagto.Admin (GH)","Conta(s) Admin (GH)","Históricos"])}{menu("♟ (PH/RH)",["Ordens completas","Ordens participantes","Estado PH/RH"])}{menu("♟ (GH)",["Fila GH","Estado GH"])}{menu("♟ Participantes",["Cadastrados","Cadastrar","Estado PH/RH","Estado GH"])}{menu("⚙ Configurações",["Pacotes/Planos","Avisos do Sistema","Configurações","Limpar DB"])}</> : <>{menu("♟ tsedakah",["Minha conta","Indicações"])}{menu("Ordens (GH)",["Ordens abertas","Histórico"])}{menu("Ordens (PH/RH)",["Ordens abertas","Histórico"])}</>}<span className="nav-spacer"/><button>◉ Sobre</button><span className="clock">CRON 09:50:01</span><button className="logout" onClick={()=>{localStorage.removeItem("ltg_session");router.push("/login")}}>Sair</button></header>;
}
