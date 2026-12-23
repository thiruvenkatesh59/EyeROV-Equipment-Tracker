
// Check login token
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "/login.html";
}

// Display username
document.getElementById("username").textContent =
    localStorage.getItem("username") || "Admin";

// HTML elements
const equipmentTableBody = document.getElementById("equipmentTableBody");

const totalCount = document.getElementById("totalCount");
const availableCount = document.getElementById("availableCount");
const inUseCount = document.getElementById("inUseCount");
const maintenanceCount = document.getElementById("maintenanceCount");

const equipmentModal = document.getElementById("equipmentModal");
const addEquipmentButton = document.getElementById("addEquipmentButton");
const closeModalButton = document.getElementById("closeModalButton");
const equipmentForm = document.getElementById("equipmentForm");
const formMessage = document.getElementById("formMessage");

const equipmentName = document.getElementById("equipmentName");
const equipmentType = document.getElementById("equipmentType");
const equipmentStatus = document.getElementById("equipmentStatus");

// Track editing equipment
let editingEquipmentId = null;

// Fetch equipment
async function loadEquipment() {
    try {
        const response = await fetch("/api/equipment", {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("username");
            window.location.href = "/login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load equipment");
        }

        const equipment = await response.json();

        displayEquipment(equipment);
        updateStatistics(equipment);

    } catch (error) {
        equipmentTableBody.innerHTML =
            `<tr><td colspan="6">${error.message}</td></tr>`;
    }
}

// Display equipment
function displayEquipment(equipment) {
    equipmentTableBody.innerHTML = "";

    if (equipment.length === 0) {
        equipmentTableBody.innerHTML =
            `<tr><td colspan="6">No equipment found.</td></tr>`;
        return;
    }

    equipment.forEach(item => {
        const row = document.createElement("tr");

        const values = [
            item.id,
            item.name,
            item.type,
            item.status,
            item.created_at
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        // Action buttons
        const actionCell = document.createElement("td");

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-button";

        editButton.addEventListener("click", () => {
            openEditModal(item);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            deleteEquipment(item.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        equipmentTableBody.appendChild(row);
    });
}

// Update dashboard statistics
function updateStatistics(equipment) {
    totalCount.textContent = equipment.length;

    availableCount.textContent =
        equipment.filter(item => item.status === "Available").length;

    inUseCount.textContent =
        equipment.filter(item => item.status === "In Use").length;

    maintenanceCount.textContent =
        equipment.filter(item => item.status === "Maintenance").length;
}

// Open Add Modal
addEquipmentButton.addEventListener("click", () => {
    editingEquipmentId = null;
    equipmentForm.reset();

    equipmentModal.querySelector("h2").textContent = "Add New Equipment";
    equipmentForm.querySelector('button[type="submit"]').textContent =
        "Save Equipment";

    formMessage.textContent = "";
    equipmentModal.style.display = "flex";
});

// Open Edit Modal
function openEditModal(item) {
    editingEquipmentId = item.id;

    equipmentName.value = item.name;
    equipmentType.value = item.type;
    equipmentStatus.value = item.status;

    equipmentModal.querySelector("h2").textContent = "Edit Equipment";
    equipmentForm.querySelector('button[type="submit"]').textContent =
        "Update Equipment";

    formMessage.textContent = "";
    equipmentModal.style.display = "flex";
}

// Close Modal
closeModalButton.addEventListener("click", () => {
    equipmentModal.style.display = "none";
});

// Close modal outside click
window.addEventListener("click", (event) => {
    if (event.target === equipmentModal) {
        equipmentModal.style.display = "none";
    }
});

// Add or Update Equipment
equipmentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = equipmentName.value.trim();
    const type = equipmentType.value.trim();
    const status = equipmentStatus.value;

    const isEditing = editingEquipmentId !== null;

    const url = isEditing
        ? `/api/equipment/${editingEquipmentId}`
        : "/api/equipment";

    const method = isEditing ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({
                name: name,
                type: type,
                status: status
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Operation failed");
        }

        alert(
            isEditing
                ? "Equipment updated successfully!"
                : "Equipment added successfully!"
        );

        equipmentForm.reset();
        equipmentModal.style.display = "none";
        editingEquipmentId = null;

        loadEquipment();

    } catch (error) {
        formMessage.textContent = error.message;
    }
});

// Delete Equipment
async function deleteEquipment(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this equipment?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`/api/equipment/${id}`, {
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to delete equipment");
        }

        alert("Equipment deleted successfully!");

        // Refresh dashboard
        loadEquipment();

    } catch (error) {
        alert(error.message);
    }
}

// Logout
document.getElementById("logoutButton").addEventListener("click", () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    window.location.href = "/login.html";
});

// Load equipment when page opens
loadEquipment();
