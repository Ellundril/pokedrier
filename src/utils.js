export function formaterDonnee(pokemon) {
  const { pokedex_id, name, types, sprites } = pokemon;
  return { id: pokedex_id, nom: name.fr, types: types, image: sprites.regular };
}

export function setupCases() {
  const NB = 24;
  let tab = [];

  for (let i = 1; i <= NB; i++) {
    tab.push({
      id: i,
      open: false,
      pokemon: null,
    });
  }
  return tab;
}
