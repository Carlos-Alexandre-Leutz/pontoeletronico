import { collection, addDoc, getDocs, query, where, limit } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Registra erros na coleção "logs" (só o admin lê). Limitado para um erro
// em loop não encher o banco.
const MAX_POR_SESSAO = 5;
const MAX_MENSAGEM = 300;
const MAX_ONDE = 200;
const vistos = new Set();

// Onde o erro aconteceu: as primeiras linhas da pilha (arquivo:linha:coluna),
// sem o endereço do site, para caber no limite do campo.
function ondeAconteceu(erro, local) {
  const linhas = String(erro?.stack ?? "")
    .split("\n")
    .filter((l) => /:\d+:\d+/.test(l))
    .slice(0, 3)
    .map((l) => l.trim().replace(/https?:\/\/[^\s()]*\//g, ""));
  return (linhas.length ? linhas.join("\n") : local ?? "").slice(0, MAX_ONDE);
}

// `local` é "arquivo:linha:coluna" quando o navegador não entrega a pilha.
export function iniciarLogs(db, pegarUid) {
  const registrar = (origem, erro, local) => {
    const principal = String(erro?.message ?? erro ?? "").slice(0, MAX_MENSAGEM);
    if (!principal || vistos.size >= MAX_POR_SESSAO || vistos.has(`${origem}:${principal}`)) return;
    vistos.add(`${origem}:${principal}`);
    const onde = ondeAconteceu(erro, local);
    addDoc(collection(db, "logs"), {
      origem: String(origem).slice(0, 60),
      mensagem: (onde ? `${principal}\n${onde}` : principal).slice(0, 500), // limite da regra do banco
      pagina: `${location.host}${location.pathname}`.slice(0, 200), // o host mostra se foi no site ou num teste local
      uid: pegarUid() ?? "",
      em: new Date().toISOString(),
    }).catch(() => {}); // o log nunca pode gerar outro erro
  };
  window.addEventListener("error", (e) => registrar("erro", e.error ?? e.message, `${(e.filename ?? "").replace(/^.*\//, "")}:${e.lineno}:${e.colno}`));
  window.addEventListener("unhandledrejection", (e) => registrar("promessa", e.reason));
  return registrar;
}

export const ADMIN_EMAIL = "tercmtcarlosl@gmail.com";

const lerVisto = (tipo) => { try { return localStorage.getItem(`adminVisto:${tipo}`) ?? ""; } catch { return ""; } };

export function marcarVisto(tipo) {
  try { localStorage.setItem(`adminVisto:${tipo}`, new Date().toISOString()); } catch {}
}

// Quantos logs e sugestões chegaram desde a última vez que o admin abriu cada aba.
export async function contarNovos(db) {
  const novos = (tipo) => getDocs(query(collection(db, tipo), where("em", ">", lerVisto(tipo)), limit(100)));
  const [l, s] = await Promise.all([novos("logs"), novos("sugestoes")]);
  return { logs: l.size, sugestoes: s.size };
}
