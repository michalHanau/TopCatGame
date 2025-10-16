const express = require('express');
const router = express.Router();

const controller = require('../controller/CatController')

router.get('/', async (req, res, next) => {
    try {
        const result = await controller.getAllCats(req.query)
        res.json(result);
    }
    catch (error) {
        if (error.message.startsWith('Not found'))
            res.status(404).send(`Not found`);
        next(error);
    }
})

module.exports = router;
