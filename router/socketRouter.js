const router = require('express').Router();
const listSocket = require('../controller/socketController');
const middleware = require('../middleware/middlewareController');

// [POST]
router.post('/socket/add', listSocket.addSocket);

// [GET]
router.get('/socket/get/:id', listSocket.getSocket);

// [GET]
router.get('/socket/getall', listSocket.getallSocket);

// [PUT]
router.put('/socket/update/:id', listSocket.updateSocket);

// [DELELE]
router.delete('/socket/delete/:id', listSocket.deleteSocket);

module.exports = router;
