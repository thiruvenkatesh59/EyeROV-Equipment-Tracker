
// Connect to Socket.IO server
const socket = io();

// Check connection
socket.on("connect", () => {
    console.log("Connected to real-time server:", socket.id);
});

// Listen for equipment changes
socket.on("equipmentChanged", (data) => {
    console.log("Equipment changed:", data.action);

    // Refresh equipment table and statistics
    loadEquipment();
});

// Check connection errors
socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error.message);
});
