// Vamos tentar fazer um programa em JS/Node
// Gerenciador de tarefas em memoria: adicionar, concluir, listar, resumo.

class GerenciadorTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoId = 1;
  }

  adicionar(titulo) {
    const tarefa = { id: this.proximoId++, titulo, concluida: false };
    this.tarefas.push(tarefa);
    return tarefa;
  }

  concluir(id) {
    const tarefa = this.tarefas.find((t) => t.id === id);
    if (!tarefa) return false;
    tarefa.concluida = true;
    return true;
  }

  remover(id) {
    const antes = this.tarefas.length;
    this.tarefas = this.tarefas.filter((t) => t.id !== id);
    return this.tarefas.length < antes;
  }

  listar() {
    if (this.tarefas.length === 0) {
      console.log("  (nenhuma tarefa)");
      return;
    }
    for (const t of this.tarefas) {
      console.log(`  [${t.concluida ? "x" : " "}] ${t.id}. ${t.titulo}`);
    }
  }

  resumo() {
    const total = this.tarefas.length;
    const concluidas = this.tarefas.filter((t) => t.concluida).length;
    return { total, concluidas, pendentes: total - concluidas };
  }
}

// Demonstracao
const gerenciador = new GerenciadorTarefas();
gerenciador.adicionar("Estudar Node.js");
gerenciador.adicionar("Publicar programa no GitHub");
gerenciador.adicionar("Revisar o catalogo da loja");
gerenciador.adicionar("Fazer backup dos arquivos");

gerenciador.concluir(1);
gerenciador.concluir(2);
gerenciador.remover(4);

console.log("=== Gerenciador de tarefas ===");
gerenciador.listar();

const r = gerenciador.resumo();
console.log(
  `\nResumo: ${r.total} tarefas | ${r.concluidas} concluidas | ${r.pendentes} pendentes`
);

// Teste simples
const ok =
  r.total === 3 && r.concluidas === 2 && r.pendentes === 1 &&
  gerenciador.concluir(999) === false;
console.log(ok ? "TESTE OK" : "TESTE FALHOU");
if (!ok) process.exit(1);
