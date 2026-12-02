import Joi from "joi";

const carValidator=Joi.object({
    brand:Joi.string().required().min(1).max(20).regex(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/).messages({'string.pattern.base': 'only A-Z','string.min':'minimum 1 character','string.max':'maximum 20 characters'}),
    year:Joi.number().min(1990).max(2026).required().messages({'number.base': 'Year is required','number.min':'min year 1990','number.max':'max year 2026'}),
    price:Joi.number().min(1).max(1000000).required().messages({'number.base': 'Price is required',
        'any.required': 'Price is required','number.min': 'minimum price 1 $','number.max':'maximum price 1 000 000 $'})
})
export default carValidator;
