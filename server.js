const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/usuarios', (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        if (!nome || !email || !senha) {
            return res.status(400).json({ message: 'Preencha nome, email e senha.' });
        }
        const nomeSemEsp = nome.trim();
        const emaiSemEsp = email.trim();
        const senhaSemEsp = senha.trim();
        if (nomeSemEsp.length < 3) {
            return res.status(400).json({ message: 'O nome deve ter no mínimo 3 caracteres.' });
        }
        if (!emaiSemEsp.includes('@')) {
            return res.status(400).json({ message: 'O email deve conter o símbolo @.' });
        }
        if (senhaSemEsp.length < 4) {
            return res.status(400).json({ message: 'A senha deve ter no mínimo 4 caracteres.' });
        }
        const arquivo = './usuarios.json';
        let usuarios = [];
        if (fs.existsSync(arquivo)) {
            const dados = fs.readFileSync(arquivo, 'utf8').trim();
            if (dados) {
                usuarios = JSON.parse(dados);
            }
        }
        const novoUsuario = { nome: nomeSemEsp, email: emaiSemEsp, senha: senhaSemEsp };
        usuarios.push(novoUsuario);
        fs.writeFileSync(arquivo, JSON.stringify(usuarios, null, 2));

        res.status(201).json({ message: 'Usuário cadastrado com sucesso!', usuario: novoUsuario });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Erro ao processar a solicitação.', errorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`O servidor está rodando na porta: ${PORT}`);
});