/**
 * Novedad - Constante que limita el campo "plataform"
 */

export const ALLOW_PLATAFORM = {
  playstation: "playstation",
  xbox: "xbox",
  nintendo: "nintendo",
  pc: "pc",
  multiplataforma: "multiplataforma"
};


/**
 * Funcion para comprobar plataformas permitidas
 */
const ALLOWED_VALUES = Object.values(ALLOW_PLATAFORM);


export const isPlatformAllowed = (plataform) => {
  if (typeof plataform !== "string" || plataform.trim() === "") return false;
  const normalized = plataform.toLowerCase().trim();
  return ALLOWED_VALUES.some((allowed) => normalized.includes(allowed));
};






/**
 * Funciones de comprobacion
 */

/** Metaobjeto - NO exportamos 4 funciones diferentes, exportamos 1 obejtos con todas las funciones que necesitamos */
export const tester = {
    allowedId: (id, games) => Number.isInteger(id) && id > 0 && games.some((g) => g.id === id),
    allowedStock: (num) => Number.isInteger(num) && num >= 0,
    allowedTitle: (title, games) =>
        typeof title === "string" && title.trim() !== "" &&
        !games.some((g) => g.title.trim().toLowerCase() === title.trim().toLowerCase()),
    isPlatformAllowed,
}




