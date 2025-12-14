import React from 'react';
import useForm from '../hooks/useForm';
import './FormDemo.css';

const initialState = {
    username: '',
    email: '',
    subscribe: false
};

const validationRules = {
    username: { required: true, minLength: 4, message: 'Username harus minimal 4 karakter.' },
    email: { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Format email tidak valid.' }
};

function FormDemo() {
    const { formData, errors, handleChange, validate, resetForm } = useForm(initialState);
    const [submittedData, setSubmittedData] = React.useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate(validationRules)) {
            setSubmittedData(formData);
            console.log('Form Submitted Successfully:', formData);
            resetForm(); 
        } else {
            setSubmittedData(null);
            console.log('Form validation failed', errors);
        }
    };

    return (
        <div className="form-demo">
            <form onSubmit={handleSubmit} className="custom-form">
                <div className="form-group">
                    <label htmlFor="username">Username:</label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className={errors.username ? 'input-error' : ''}
                    />
                    {errors.username && <span className="error-message">{errors.username}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group checkbox-group">
                    <input
                        type="checkbox"
                        id="subscribe"
                        name="subscribe"
                        checked={formData.subscribe}
                        onChange={handleChange}
                    />
                    <label htmlFor="subscribe">Subscribe ke Newsletter</label>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary">Submit</button>
                    <button type="button" className="btn btn-secondary" onClick={resetForm}>Reset</button>
                </div>
            </form>

            {submittedData && (
                <div className="submitted-data">
                    <h4>Data Tersubmit:</h4>
                    <pre>{JSON.stringify(submittedData, null, 2)}</pre>
                </div>
            )}
        </div>
    );
}

export default FormDemo;