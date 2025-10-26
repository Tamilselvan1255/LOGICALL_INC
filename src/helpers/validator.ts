import joi from "joi";

const entrySchema = joi.object({
    title: joi.string().required(),
    type: joi.string().valid("Movie", "TV Show").required(),
    director: joi.string().required(),
    budget: joi.string().required(),
    location: joi.string().required(),
    duration: joi.string().required(),
    year: joi.string().required()
});

export default entrySchema