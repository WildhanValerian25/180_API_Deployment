require("dotenv").config();
const express = require("express");
const connectDatabase = require("./config/db");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databasePromise = null;

app.use(async (req, res, next) => {
    try {
        if (!databaseReady) {
            if (!databasePromise) {
                databasePromise = connectDatabase();
            }

            await databasePromise;
            databaseReady = true;
        }

        next();
    } catch (error) {
        console.error("Database initialization failed:", error.message);

        databasePromise = null;

        return res.status(500).json({
            message: "Database initialization failed."
        });
    }
});

app.use("/api", require("./routes/api"));

// Hanya untuk menjalankan di lokal (node index.js). Di Vercel, app di-export.
if (require.main === module) {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}

module.exports = app;
