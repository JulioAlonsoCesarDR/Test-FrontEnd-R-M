import { Character } from '@/app/page';
//import { getCharacters, CharacterFilter } from 'rickmortyapi';

export const fetchCharacters = async () => {
   /*  const response = await getCharacters();
  return response.data.results; */

  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    if (!response.ok) {
      throw new Error('Error al obtener los personajes');
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error en fetchCharacters:', error);
    return [];
  }
}

export async function searchCharacterByName(name: string): Promise<Character[]> {
/*   try {
    const filter: CharacterFilter = {
      name,
    };

    const { data } = await getCharacters(filter);

    return data.results || [];
  } catch (error) {
    console.error("Error buscando personaje:", error);
    return [];
  } */

  try {
    const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${name}`);
    if (!response.ok) {
      throw new Error('Error al obtener los personajes');
    }
    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Error en fetchCharacters:', error);
    return [];
  }
}
