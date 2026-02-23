import { useEffect, useState } from "react";
import { getAllCharacters } from "./../../services/fetchs";

const CharacterList = () => {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAllCharacters();
      setCharacters(data);
    };

    fetchData();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Personajes de Dragon Ball</h1>

      <div className="grid">
        {characters.map((char) => (
          <div key={char.id} className="card">
            <img src={char.image} alt={char.name} />
            <h3>{char.name}</h3>
            <p><strong>Raza:</strong> {char.race}</p>
            <p><strong>Ki:</strong> {char.ki}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CharacterList;