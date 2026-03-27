const express = require("express");
const hospitalController = require("../controllers/hospitalController");

const router = express.Router();

router.get("/hospitals", hospitalController.getAllHospitals);
router.get("/hospital/:id/departments", hospitalController.getHospitalDepartments);
router.get("/hospital/:id/wait-time", hospitalController.getHospitalWaitTime);
router.get("/hospital/:id/crowd-level", hospitalController.getHospitalCrowdLevel);
router.post("/hospital/:id/update", hospitalController.updateHospitalDepartment);
router.get("/recommend-hospital", hospitalController.recommendHospital);

module.exports = router;
