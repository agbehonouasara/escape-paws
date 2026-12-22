var express = require('express');
var router = express.Router();
let fs= require("fs");

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('pageAccueil');
});

// PAGE DE Connexion
router.get('/login', function(req, res, next) {
  res.render('login');
});

// PAGE DE Connexion
router.post('/login', function(req, res, next) {
  const user_pseudo= req.body.pseudo;
  const users= JSON.parse(fs.readFileSync("./data/users.json", "utf-8"));

  const userExiste =  users.find(user => user.user_name === user_pseudo);
  let found= false;

  if (!userExiste) {
    users.push({user_name: user_pseudo});
    fs.writeFileSync("./data/users.json", JSON.stringify(users, null, 2), "utf-8");
  }

  req.session.pseudo = user_pseudo;
  req.session.startTime = Date.now();
  return res.redirect('/PageChrg');

  
});

// PAGE DE CHARGEMENT
router.get('/PageChrg', function(req, res, next) {
  res.render('PageChrg');
});

/* cinematique intro */
router.get('/cine1', function(req, res, next) {
  res.render('cine1');
});


/* bureau */
router.get('/bureau', function(req, res, next) {
  res.render('bureau');
});

/* ttic toc toe */
router.get('/tictac', function(req, res, next) {
  res.render('tictac');
});

/* plan a suivre */
router.get('/plan', function(req, res, next) {
  res.render('plan');
});


/* chambre 1 */
router.get('/chambreSeb', function(req, res, next) {
  res.render('chambreSeb');
});

/* mots melé */
router.get('/Grill', function(req, res, next) {
  res.render('Grill');
});
/* cinematique entre porte  */
router.get('/porte2', function(req, res, next) {
  res.render('porte2');
});

/* plan en avancer 1 */
router.get('/plan2', function(req, res, next) {
  res.render('plan2');
});


/* chambre 2 */
router.get('/chambreEdou', function(req, res, next) {
  res.render('ChambreEdou');
});

/* flipcart */
router.get('/flipcart', function(req, res, next) {
  res.render('flipcart');
});

/* cinematique entre porte  */
router.get('/porte', function(req, res, next) {
  res.render('porte');
});

/* cinematique entre porte  */
router.get('/porte3', function(req, res, next) {
  res.render('porte3');
});


/* plan en avancer 2 */
router.get('/plan3', function(req, res, next) {
  res.render('plan3');
});


/* chambre 3 */
router.get('/chambrePen', function(req, res, next) {
  res.render('chambrePen');
});

/* flappychat */
router.get('/flappychat', function(req, res, next) {
  res.render('flappychat');
});
/* cinematique entre porte  */
router.get('/porte_fin', function(req, res, next) {
  res.render('porte_fin');
});

/* plan en avancer 3 */
router.get('/plan_fin', function(req, res, next) {
  res.render('plan_fin');
});

/* chambre 4 */
router.get('/chambreBar', function(req, res, next) {
  res.render('chambreBar');
});

// jeu  snake case 
router.get('/snake', function(req, res, next) {
  res.render('snake');
});

/* cinematique de fin */
router.get('/cine_fin', function(req, res, next) {
  const pseudo = req.session.pseudo;
  const startTime = req.session.startTime;

  let duration = 0;
  if (startTime) {
    duration = Math.floor((Date.now() - startTime) / 1000);
  }

  res.render('cine_fin',{
    pseudo,
    duration});
});

/* page de credits */
router.get('/pageCredit', function(req, res, next) {
  res.render('pageCredit');
});

/* cinematique entre porte  */
router.get('/pageAccueil', function(req, res, next) {
  res.render('pageAcceuil');
});



module.exports = router
