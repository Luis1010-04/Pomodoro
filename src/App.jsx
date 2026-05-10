import { useState, useEffect } from 'react';

function App() {
  // 1. Definimos el estado: los minutos iniciales
  const [segundos, setSegundos] = useState(1500); // 25 minutos = 1500 seg
  const [activo, setActivo] = useState(false);

  // 2. useEffect: Controla el "latido" del cronómetro
  useEffect(() => {
    let intervalo = null;

    if (activo && segundos > 0) {
      intervalo = setInterval(() => {
        setSegundos((segundos) => segundos - 1);
      }, 1000);
    } else {
      clearInterval(intervalo);
    }

    // Limpieza del intervalo cuando el componente se destruye
    return () => clearInterval(intervalo);
  }, [activo, segundos]);

  // 3. Formatear el tiempo de segundos a MM:SS
  const formatearTiempo = (totalSegundos) => {
    const minutos = Math.floor(totalSegundos / 60);
    const segs = totalSegundos % 60;
    return `${minutos}:${segs < 10 ? '0' : ''}${segs}`;
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
      <h1>Mi Pomodoro</h1>
      <div style={{ fontSize: '4rem', fontWeight: 'bold' }}>
        {formatearTiempo(segundos)}
      </div>
      
      <div style={{ marginTop: '20px' }}>
        <button onClick={() => setActivo(!activo)}>
          {activo ? 'Pausar' : 'Iniciar'}
        </button>
        
        <button onClick={() => { setSegundos(1500); setActivo(false); }} style={{ marginLeft: '10px' }}>
          Reiniciar
        </button>
      </div>
    </div>
  );
}

export default App;