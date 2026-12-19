import imageKit from "../configs/imagekit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

// Controller for creating a new resume
export const createResume = async (req, res) => {
    try {
        const userId = req.userId;
        const {title} = req.body;

        const newResume = await Resume.create({userId, title});
        return res.status(201).json({ message: "Resume created successfully.", resume: newResume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for deleting a resume
export const deleteResume = async (req, res) => {
    try {
        const userId = req.userId;
        const {resumeId} = req.params;

        await Resume.findOneAndDelete({ userId, _id: resumeId });
        return res.status(200).json({ message: "Resume deleted successfully." });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for getting resume by ID
export const getResumeById = async (req, res) => {
    try {
        const userId = req.userId;
        const {resumeId} = req.params;

        const resume = await Resume.findOne({ userId, _id: resumeId });
        if (!resume) {
            return res.status(404).json({ message: "Resume not found." });
        }

        resume.__v = undefined; // Hide __v in response
        resume.createdAt = undefined; // Hide createdAt in response
        resume.updatedAt = undefined; // Hide updatedAt in response

        return res.status(200).json({ message: "Resume fetched successfully.", resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for getting public resume by ID
export const getPublicResumeById = async (req, res) => {
    try {
        const {resumeId} = req.params;

        const resume = await Resume.findOne({ _id: resumeId, public: true });
        if (!resume) {
            return res.status(404).json({ message: "Public resume not found." });
        }

        return res.status(200).json({ message: "Public resume fetched successfully.", resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}

// Controller for updating a resume
export const updateResume = async (req, res) => {
    try {
        const userId = req.userId;
        const {resumeId, resumeData, removeBackground} = req.body;
        const image = req.file;

        let resumeDataCopy;

        if (typeof resumeData === 'string') {
            resumeDataCopy = await JSON.parse(resumeData);
        } else {
            resumeDataCopy = structuredClone(resumeData);
        }

        if (image) {
            const imageBufferData = fs.createReadStream(image.path);

            const response = await imageKit.files.upload({
            file: imageBufferData,
            fileName: 'resume.png',
            folder: 'user-resumes',
            transformation: {
                pre: 'w-300, h-300, fo-face, z-0.75' + (removeBackground ? ',e-bgremove' : '')
            }
            });

            resumeDataCopy.personal_info.image = response.url;
        }

        

        const resume =  await Resume.findOneAndUpdate({userId, _id: resumeId}, resumeDataCopy, {new: true});
        return res.status(200).json({ message: "Resume updated successfully.", resume });
    } catch (error) {
        return res.status(400).json({ message: error.message });
    }
}