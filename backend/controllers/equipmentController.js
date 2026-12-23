
const db = require("../config/database");

// GET all equipment
exports.getAllEquipment = (req, res) => {
    db.all("SELECT * FROM equipment ORDER BY id DESC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json(rows);
    });
};

// GET equipment by ID
exports.getEquipmentById = (req, res) => {
    const { id } = req.params;

    db.get("SELECT * FROM equipment WHERE id = ?", [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (!row) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        res.status(200).json(row);
    });
};

// ADD new equipment
exports.addEquipment = (req, res) => {
    const { name, type, status } = req.body;

    if (!name || !type) {
        return res.status(400).json({
            message: "Equipment name and type are required"
        });
    }

    const equipmentStatus = status || "Available";

    db.run(
        `INSERT INTO equipment (name, type, status) VALUES (?, ?, ?)`,
        [name, type, equipmentStatus],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            // Notify all connected clients
            req.app.get("io").emit("equipmentChanged", {
                action: "added"
            });

            res.status(201).json({
                message: "Equipment added successfully",
                id: this.lastID
            });
        }
    );
};

// UPDATE equipment
exports.updateEquipment = (req, res) => {
    const { id } = req.params;
    const { name, type, status } = req.body;

    if (!name || !type || !status) {
        return res.status(400).json({
            message: "Name, type and status are required"
        });
    }

    db.run(
        `UPDATE equipment
         SET name = ?, type = ?, status = ?,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
        [name, type, status, id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({ message: "Equipment not found" });
            }

            // Notify all connected clients
            req.app.get("io").emit("equipmentChanged", {
                action: "updated"
            });

            res.status(200).json({
                message: "Equipment updated successfully"
            });
        }
    );
};

// DELETE equipment
exports.deleteEquipment = (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM equipment WHERE id = ?", [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        // Notify all connected clients
        req.app.get("io").emit("equipmentChanged", {
            action: "deleted"
        });

        res.status(200).json({
            message: "Equipment deleted successfully"
        });
    });
};
