import joi from "joi";


const chatSchema = joi.object({
        from: joi.string().required(),
        to: joi.string().required(),
        message: joi.string().required(),
        created_At: joi.string().required()
    }).required();

export default chatSchema;
