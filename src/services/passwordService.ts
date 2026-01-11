export function generatePass(): string {
  const tamanho: number = 16;
  const minusculas: string = "abcdefghijklmnopqrstuvwxyz";
  const maiusculas: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numeros: string = "0123456789";
  const especiais: string = "!@#$%^&*()-_=+[]{}<>?";

  const todos = minusculas + maiusculas + numeros + especiais;

  let senha = [
    minusculas[Math.floor(Math.random() * minusculas.length)],
    maiusculas[Math.floor(Math.random() * maiusculas.length)],
    numeros[Math.floor(Math.random() * numeros.length)],
    especiais[Math.floor(Math.random() * especiais.length)],
  ];

  for (let i = senha.length; i < tamanho; i++) {
    senha.push(todos[Math.floor(Math.random() * todos.length)]);
  }

  // Embaralha a senha
  return senha.sort(() => Math.random() - 0.5).join("");
}
