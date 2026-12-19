import openai from "../configs/ai.js";
import Resume from "../models/Resume.js";

// Controller for enhancing resume's professional summary using AI
export const enhanceProfessionalSummary = async (req, res) => {
    try {
        const {userContent} = req.body;

        if (!userContent) {
            return res.status(400).json({error: "User content is required"});
        }

        const response = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {role: "system", content: "You are a professional resume writer. Enhance the given professional summary to make it more impactful and concise. Keep the summary 1 to 2 lines long and make it ATS friendly. Don't add special characters or multiple paragraphs. There should be no * signs."},
                {role: "user", content: userContent}
            ]
        })

        const enhancedSummary = response.choices[0].message.content;
        return res.status(200).json({enhancedSummary});

    } catch (error) {
        return res.status(500).json({error: "An error occurred while enhancing the professional summary"});
    }
}

// Controller for enhancing resume's job descriptions using AI
export const enhanceJobDescription = async (req, res) => {
    try {
        const {userContent} = req.body;

        if (!userContent) {
            return res.status(400).json({error: "User content is required"});
        }

        const response = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {role: "system", content: "You are a professional resume writer. Enhance the given job description to make it more impactful and concise. Use action verbs and quantify achievements where possible. Keep the description 2 to 3 lines long and make it ATS friendly. Don't add special characters or multiple paragraphs. There should be no * signs."},
                {role: "user", content: userContent}
            ]
        })

        const enhancedDescription = response.choices[0].message.content;
        return res.status(200).json({enhancedDescription});

    } catch (error) {
        return res.status(500).json({error: "An error occurred while enhancing the job description"});
    }
}

// Controller for uploading a resume to a database
export const uploadResume = async (req, res) => {
    try {
        const {resumeText, title} = req.body;
        const userId = req.userId;

        if (!resumeText) {
            return res.status(400).json({error: "Resume text is required"});
        }



        const response = await openai.chat.completions.create({
            model: process.env.OPENAI_MODEL,
            messages: [
                {role: "system", content: "You are a professional resume writer that can extract data from resumes."},
                {role: "user", content: `Extract data from this resume: ${resumeText}. Provide the data in the following JSON format with no additional text before or after:
                {
                professional_summary: {type: String, default: ''},
                    skills: [{type: String}],
                    personal_info: {
                        image: {type: String, default: ''},
                        full_name: {type: String, default: ''},
                        profession: {type: String, default: ''},
                        email: {type: String, default: ''},
                        phone: {type: String, default: ''},
                        location: {type: String, default: ''},
                        linkedIn: {type: String, default: ''},
                        website: {type: String, default: ''},
                    },

                    experience: [{
                        company: {type: String, default: ''},
                        position: {type: String, default: ''},
                        start_date: {type: String, default: ''},
                        end_date: {type: String, default: ''},
                        description: {type: String, default: ''},
                        isCurrent: {type: Boolean, default: false},
                    }],

                    project: [{
                        name: {type: String, default: ''},
                        type: {type: String, default: ''},
                        description: {type: String, default: ''},
                    }],

                    education: [{
                        institution: {type: String, default: ''},
                        degree: {type: String, default: ''},
                        field: {type: String, default: ''},
                        graduation_date: {type: String, default: ''},
                        gpa: {type: String, default: ''},
                        }]
                }`}
            ],

            response_format: {type: "json_object"}
        })

        const extractedData = response.choices[0].message.content;
        const parsedData = JSON.parse(extractedData);
        const newResume = await Resume.create({userId, title:title, ...parsedData})
        return res.status(200).json({resumeId: newResume._id});

    } catch (error) {
        return res.status(500).json({error: "An error occurred while extracting data from the resume"});
    }
}