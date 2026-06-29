import { useState, useEffect } from 'react'


const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/')
      .then(response => response.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error al obtener datos del backend: %o", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Cargando...</div>;
  if (error) return <div>Error: {error}</div>;

  console.log("Data recibida del backend: %o", data);

  return (
    <>
      <h2>La hora es {data?.time} y el hostname es {data?.hostname}</h2>
    </>
  )
}

export default App
