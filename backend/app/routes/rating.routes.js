const { authJwt } = require('../middleware');
const controller = require('../controllers/rating.controller');
const router = require('express').Router();

module.exports = function (app) {
    app.use(function (req, res, next) {
        res.header(
            'Access-Control-Allow-Headers',
            'x-access-token, Origin, Content-Type, Accept'
        );
        next();
    });

    // Route to create or update a rating
    router.post('/create', [authJwt.verifyToken], controller.createRating);

    // Mount the router on the /api/ratings path
    app.use('/api/ratings', router);
};
