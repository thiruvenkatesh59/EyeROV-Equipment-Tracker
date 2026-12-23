const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");

const {
    getAllEquipment,
    getEquipmentById,
    addEquipment,
    updateEquipment,
    deleteEquipment
} = require("../controllers/equipmentController");

// Protect all equipment routes
router.use(verifyToken);

router.get("/", getAllEquipment);
router.get("/:id", getEquipmentById);
router.post("/", addEquipment);
router.put("/:id", updateEquipment);
router.delete("/:id", deleteEquipment);

module.exports = router;