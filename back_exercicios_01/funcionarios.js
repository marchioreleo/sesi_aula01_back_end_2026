const funcionarios = [
    { nome: 'Leonardo', cargo: 'CEO', salario: 100000.00, tempo: 10000 },
    { nome: 'Juliano', cargo: 'Analista', salario: 3500.00, tempo: 2000 },
    { nome: 'Jéssica', cargo: 'Desenvolvedor', salario: 4000.00, tempo: 3000 },
    { nome: 'Eloisa', cargo: 'Designer', salario: 3000.00, tempo: 1500 },
    { nome: 'Duda', cargo: 'Suporte Técnico', salario: 2500.00, tempo: 1000 },
    { nome: 'Yasmin', cargo: 'Estagiário', salario: 1500.00, tempo: 500 },
];
funcionarios.forEach(funcionario => {
    console.log(`Nome: ${funcionario.nome}, Cargo: ${funcionario.cargo}, Salário: R$${funcionario.salario.toFixed(2)}, Tempo: ${funcionario.tempo} horas`);
});