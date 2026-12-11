import { INVENTORY } from './definitions.js'

const test = (accion, mostrar) => {
    
    const titulo = accion.toString().replace(/^\(\)\s*=>\s*/, '');
    console.log(`\n=== ${titulo} ===`);
    try {
        const resultado = accion();
        console.table(mostrar ? mostrar() : resultado);
    } catch (error) {
        console.error(`ERROR: ${error.message}`);
    }
};

const inventario = () => INVENTORY.games;

test(inventario);

test(() => INVENTORY.add("The Witcher 3", "PC", 10), inventario);
test(() => INVENTORY.add("Spider-Man 2", "Sega", 3), inventario);
test(() => INVENTORY.add("Hades", "PC", -2), inventario);

test(() => INVENTORY.changeStock(3, 20), () => INVENTORY.games.find((g) => g.id === 3));
test(() => INVENTORY.changeStock(99, 5), inventario);

test(() => INVENTORY.filterPlataform("PC"));
test(() => INVENTORY.filterPlataform("Sega"));
test(() => INVENTORY.avaliables());
test(() => INVENTORY.maxStock());