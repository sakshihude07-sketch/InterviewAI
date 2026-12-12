const express = require("express");
const multer = require("multer");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");

const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage()
});

router.post("/extract", upload.single("resume"), async (req, res) => {

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "No file uploaded"
            });
        }

        let text = "";

        if (req.file.mimetype === "application/pdf") {

            const data = await pdf(req.file.buffer);
            text = data.text;

        } else if (
            req.file.mimetype ===
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ) {

            const result = await mammoth.extractRawText({
                buffer: req.file.buffer
            });

            text = result.value;

        } else {

            return res.status(400).json({
                success: false,
                message: "Unsupported file"
            });

        }

        res.json({
            success: true,
            text
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Resume extraction failed"
        });

    }

});

module.exports = router;