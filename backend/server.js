
const express = require("express");
const cors = require("cors");

const { connection } = require("./db");

const { userRouter } = require("./routes/user.route");
const { notesRouter } = require("./routes/notes.route");

const { auth } = require("./middlewere/auth.middlewere");

const app = express();

// CORS CONFIGURATION
app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5175"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// MIDDLEWARE
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("HOME Page");
});

// USER ROUTES
app.use("/user", userRouter);

// NOTES ROUTES
app.use("/notes", auth, notesRouter);

// DASHBOARD
app.get("/dashboard", auth, (req, res) => {
    res.send("Private Route");
});

// SERVER START
app.listen(8080, async () => {
    try {
        await connection;
        console.log("DB Connected");
    } catch (error) {
        console.log("DB Connection Error:", error);
    }

    console.log("Server started on port 8080");
});
