import { useState } from 'react';

function useForm(initialState) {
    const [formData, setFormData] = useState(initialState);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        
        setFormData(prevData => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (errors[name]) {
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const validate = (validationRules) => {
        let newErrors = {};
        for (const field in validationRules) {
            const rule = validationRules[field];
            const value = formData[field];

            if (rule.required && !value) {
                newErrors[field] = rule.message || `${field} wajib diisi.`;
            } else if (rule.minLength && value && value.length < rule.minLength) {
                newErrors[field] = rule.message || `${field} minimal ${rule.minLength} karakter.`;
            } else if (rule.pattern && value && !rule.pattern.test(value)) {
                newErrors[field] = rule.message || `${field} tidak valid.`;
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const resetForm = () => {
        setFormData(initialState);
        setErrors({});
    };

    return {
        formData,
        errors,
        handleChange,
        validate,
        resetForm
    };
}

export default useForm;