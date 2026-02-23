const url_base = "http://dragonball-api.com/api";

export const getAllCharacters = async () => {
  try {
    const response = await fetch(`${url_base}/characters`);
    const data = await response.json();
    return data.items; 
  } catch (error) {
    console.error("Error obteniendo personajes:", error);
  }
};


export const getCharacterById = async (id) => {
  try {
    const response = await fetch(`${url_base}/characters/${id}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error obteniendo personaje:", error);
  }
};