const Controller = require('./Controller');
const CatService = require('../services/CatService');

class CatController extends Controller {
    constructor() {
        super(CatService)
    }

    async getAllCats() {
        const data = await this.service.getAllCats();
        const cats = data.map(cat => ({
            id: cat.id,
            name: cat.name,
            image: cat.image,
            score: cat.score,
            dateCreated: cat.dateCreated
        }));
        return cats;
    }


}

let catController = new CatController();
module.exports = catController;