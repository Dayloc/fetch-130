import { useEffect, useState } from "react";

const DragonBallWithThen = () => {

  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const url = "http://dragonball-api.com/api/characters";

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error en la respuesta");
        }
        return response.json();
      })
      .then((data) => {
        setCharacters(data.items); // guardamos el array
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Hubo un problema al cargar los datos");
        setLoading(false);
      });

  }, []);

  if (loading) return <p>Cargando personajes...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Ejemplo usando .then()</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {characters.map((character) => (
          <div
            key={character.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={character.image}
              alt={character.name}
              style={{ height: "200px", objectFit: "contain" }}
            />
            <h3>{character.name}</h3>
            <p><strong>Raza:</strong> {character.race}</p>
            <p><strong>Ki:</strong> {character.ki}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DragonBallWithThen;