import express from 'express';
import * as AuthController from '../Controllers/AuthController.js';
import * as SecteurController from '../Controllers/SecteurController.js';
import * as SiteController from '../Controllers/SiteController.js';
import * as InterventionController from '../Controllers/InterventionController.js';
import {verifyToken, isClient, isTechnicien} from '../middlewares/auth.middleware.js';
import SiteSchema from '../Validations/Site.validation.js';
import updateSiteValidation from '../Validations/UpdateSite.validation.js';
import createInterventionSchema from '../Validations/Intervention.validation.js';
import positionSchema from '../Validations/positionValidation.js';
import {validate} from '../middlewares/validation.middleware.js';

const router = express.Router();


router.post("/login", AuthController.login);
router.post("/logout",verifyToken,  AuthController.logout);
router.get('/me', verifyToken, AuthController.getMe);
router.patch('/me/position', verifyToken, isTechnicien, validate(positionSchema), AuthController.updateTechnicienPosition)

// Routes Secteurs and Sites 
router.get("/secteurs",verifyToken,  isClient, SecteurController.getAll);
router.post("/sites",verifyToken,  isClient, validate(SiteSchema),  SiteController.createSite)
router.patch("/sites/:id", verifyToken,  isClient, validate(updateSiteValidation),  SiteController.updateSite)
router.get("/sites",verifyToken,  isClient,   SiteController.getMySites)

// les routes pour les interventions 
router.get('/interventions', verifyToken, InterventionController.getInterventions);
router.post('/interventions',verifyToken, validate(createInterventionSchema), InterventionController.createIntervention);
router.get('/interventions/:id', verifyToken, InterventionController.getInterventionById);

router.get('/nearby', verifyToken, isTechnicien, InterventionController.getNearbyInterventions );

router.patch('/:interventionId/prendre-en-charge', verifyToken, isTechnicien,  InterventionController.prendreEnCharge);

router.get(
    '/technicien/interventions',
    verifyToken,
    isTechnicien,
    InterventionController.getMyTechnicienInterventions
);
export default router; 

