const express = require('express');
const app = express();
const PORT = 8080;
app.use(express.json());
app.post('/alunos', (req, res) => {
    let soma = 0;
    try {
        const { nome, notas } = req.body;
        if (nome && notas) {
            for (let i = 0; i < notas.length; i++) {
                if (notas.some(notas => typeof notas != 'number')) {
                    return res.status(400).json({ message: `Digite as informações corretamente e envie novamente!` });
                }                
                soma += notas[i];
            }
            
            const media = soma / notas.length;
            if (media >= 6) {
                res.status(201).json({ message: `A média das notas do(a) aluno(a) ${nome} é:, ${media}, APROVADO!` });
            } else {
                res.status(201).json({ message: `A média das notas do(a) aluno(a) ${nome} é:, ${media}, REPROVADO!` });
            }
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação ', errorMessage: error.message })
    }
})
app.listen(PORT, () => {
    console.log(`O server está rodando na porta: ${PORT}`);
});