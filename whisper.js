// /api/whisper.js
export const config = {
    api: { bodyParser: false }
};

import formidable from "formidable";
import fs from "fs";

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method not allowed" });
    }

    const form = new formidable.IncomingForm();
    form.parse(req, async (err, fields, files) => {
        if (err) return res.status(400).json({ error: "Error parsing audio" });

        const filePath = files.audio.filepath;
        const fileStream = fs.createReadStream(filePath);

        const response = await fetch("https://api.openai.com/v1/audio/transcriptions", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
            },
            body: (() => {
                const FormData = require("form-data");
                const fd = new FormData();
                fd.append("file", fileStream);
                fd.append("model", "whisper-1");
                return fd;
            })(),
        });

        const result = await response.json();
        res.status(200).json(result);
    });
}
