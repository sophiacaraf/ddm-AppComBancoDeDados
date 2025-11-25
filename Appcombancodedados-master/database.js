import * as SQLite from 'expo-sqlite';

// Abre (ou cria) o banco local
const db = SQLite.openDatabaseSync('tarefas.db');

export async function initDB() {
await db.execAsync(`
  CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conteudo TEXT NOT NULL,
    materia TEXT NOT NULL,
    professor TEXT NOT NULL,
    dataEntrega TEXT NOT NULL
  );
`);
};

export async function adicionarTarefa(conteudo, materia, professor, dataEntrega) {
  await db.runAsync(
    'INSERT INTO  tarefas (conteudo, materia, professor, dataEntrega) VALUES (?, ?, ?, ?);',
    [conteudo, materia, professor, dataEntrega]
  );
};

export async function listarTarefas() {
  const tarefas = await db.getAllAsync('SELECT * FROM tarefas;');
  return tarefas;
};

export async function deletarTarefa(id) {
  await db.runAsync('DELETE FROM tarefas WHERE id = ?;', [id]);
};
