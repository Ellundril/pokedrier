export function formaterDonnee(pokemon) {
  const { pokedex_id, name, types, sprites } = pokemon;
  return { id: pokedex_id, nom: name.fr, types: types, image: sprites.regular };
}
