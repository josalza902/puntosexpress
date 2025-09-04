import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());


app.post('/api/simular/:tiempo', (req, res) => {
    const { tiempo } = req.params;
    const { m, v0, a } = req.body;

    
    if (m === undefined || v0 === undefined || a === undefined) {
        return res.status(400).json({ error: 'Faltan datos en el cuerpo (m, v0, a).' });
    }
    const tiempoTotal = parseInt(tiempo, 10);
    if (isNaN(tiempoTotal) || tiempoTotal <= 0) {
        return res.status(400).json({ error: 'El tiempo de simulación debe ser un número positivo.' });
    }

    
    const resultados = [];
    for (let t = 0; t <= tiempoTotal; t++) {
      
        const v = v0 + a * t;
        const e = 0.5 * m * (v ** 2);
        const d = v0 * t + 0.5 * a * (t ** 2);

       
        resultados.push({
            segundo: t,
            velocidad_final: v,
            energia_cinetica: e,
            distancia_recorrida: d
        });
    }

   
    res.json(resultados);
});


app.listen(PORT, () => {
    console.log(`Servidor de simulación en http://localhost:${PORT}`);
});