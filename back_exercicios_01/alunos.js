const alunos = [
    { nome: "Jéssica", idade: 16, cidade: "Amparo", nota: 8.5 },
    { nome: "Juliano", idade: 16, cidade: "Amparo", nota: 7.2 },
    { nome: "Leonardo", idade: 16, cidade: "Amparo", nota: 10 },
    { nome: "Eloisa", idade: 16, cidade: "Amparo", nota: 6.8 },
    { nome: "Duda", idade: 16, cidade: "Amparo", nota: 9.5 },
    { nome: "Yasmin", idade: 16, cidade: "Amparo", nota: 7.9 },
];
alunos.forEach(aluno => {
    console.log(`Nome: ${aluno.nome}, Idade: ${aluno.idade}, Cidade: ${aluno.cidade}, Nota: ${aluno.nota}`);
})