const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());
app.post('/soma', (req, res) => {
    try {
        const { numeros } = req.body;
        const soma = numeros.reduce((acumulador, atual) => {
            if(typeof atual === 'number' && !isNaN(atual)){
                return acumulador+atual;
            }
            return acumulador;
        },0);

        res.status(201).json({ message: `A soma dos numeros é igual a ${soma}` });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação ', errorMessage: error.message });
    }
});
app.listen(PORT, () => {
    console.log(`O server está rodando na porta: ${PORT}`);
});