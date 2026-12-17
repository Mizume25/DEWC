import { tester } from "./utils.js";
/**
 * Archivo donde se define objeto
 */

export const INVENTORY = {
    games: [
        {
            id: 1,
            title: "Zelda: Breath of the Wild",
            plataform: "Nintendo Switch",
            stock: 3
        },
        {
            id: 2,
            title: "God of War",
            plataform: "PlayStation 4",
            stock: 20
        },
        {
            id: 3,
            title: "Elden Ring",
            plataform: "PC",
            stock: 7
        },
        {
            id: 4,
            title: "Halo Infinite",
            plataform: "Xbox Series X",
            stock: 4
        },
        {
            id: 5,
            title: "Super Mario Odyssey",
            plataform: "Nintendo Switch",
            stock: 6
        },
        {
            id: 6,
            title: "Cyberpunk 2077",
            plataform: "PC",
            stock: 2
        },
        {
            id: 7,
            title: "Spider-Man 2",
            plataform: "PlayStation 5",
            stock: 8
        },
        {
            id: 8,
            title: "Forza Horizon 5",
            plataform: "Xbox",
            stock: 5
        },
        {
            id: 9,
            title: "Red Dead Redemption 2",
            plataform: "PlayStation 4",
            stock: 0
        },
        {
            id: 10,
            title: "Baldur's Gate 3",
            plataform: "PC",
            stock: 4
        }
    ],

    add(title, plataform, stock) {
        let msg = "";
        if (!tester.allowedTitle(title, this.games)) msg += "El titulo es nulo o vacío o esta repetido\n"
        if(!tester.isPlatformAllowed(plataform)) msg += "La plataforma no esta permitida\n"
        if (!tester.allowedStock(stock)) msg += "El stock es incoherente \n"

        if(msg.length != 0) throw new Error(msg);
        

        const game = {
            id: lastid(),
            title,
            plataform,
            stock
        };


        this.games.push(game);
    },


    changeStock(id, stock) {

        if (!tester.allowedId(id, this.games) || !tester.allowedStock(stock)) return;

        const game = this.games.find((g) => g.id === id);

        if (game) game.stock = stock;
    },

    filterPlataform (plataform) {
        if (!tester.isPlatformAllowed(plataform)) return [];

        const q = plataform.trim().toLowerCase();
        return this.games.filter((p) => p.plataform.toLowerCase().includes(q));
    },

    avaliables() {
        return this.games.filter((p) => p.stock > 0)
    },
    maxStock() {

        const max = Math.max(...this.games.map(p => p.stock))

        return this.games.filter((p) => p.stock === max )
    }



};


/** Coge el ultimo id y calcula el siguiente */
const lastid = () => {
    return Math.max(0, ...INVENTORY.games.map((g) => g.id)) + 1;
};