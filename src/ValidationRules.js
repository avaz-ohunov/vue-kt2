import * as yup from 'yup'


export const validationSchema = yup.object({
    password: yup.string()
                .required('Invalid credentials')
                .matches(''),    
})