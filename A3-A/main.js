import { INVENTORY } from './definitions.js'

const test = (fn, show) => {
    try {
        const resultado = fn();
        console.table(show ? show() : resultado);
    } catch (error) {
        console.error(`ERROR: ${error.message}`);
    }
};



const show = () => INVENTORY.games;

test(show);

test(() => INVENTORY.add("The Witcher 3", "PC", 10), show);
test(() => INVENTORY.add("Spider-Man 2", "Sega", 3), show);
test(() => INVENTORY.add("Hades", "PC", -2), show);

test(() => INVENTORY.changeStock(3, 20), () => INVENTORY.games.find((g) => g.id === 3));
test(() => INVENTORY.changeStock(99, 5), show);

test(() => INVENTORY.filterPlataform("PC"));
test(() => INVENTORY.filterPlataform("Sega"));
test(() => INVENTORY.avaliables());
test(() => INVENTORY.maxStock());