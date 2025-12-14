import React, { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

function LocalStorageDemo() {
    const [name, setName] = useLocalStorage('userName', 'Guest');
    const [age, setAge] = useLocalStorage('userAge', 25);
    const [isDarkMode, setIsDarkMode] = useLocalStorage('darkMode', false);

    const handleNameChange = (e) => {
        setName(e.target.value);
    };

    const handleAgeChange = (e) => {
        setAge(parseInt(e.target.value) || 0);
    };

    const toggleDarkMode = () => {
        setIsDarkMode(prev => !prev);
    };

    return (
        <div className="local-storage-demo" style={{ background: isDarkMode ? '#2c3e50' : '#ecf0f1', color: isDarkMode ? 'white' : 'black', padding: '20px', borderRadius: '8px' }}>
            <h3>Persist State with LocalStorage</h3>
            <div className="form-group">
                <label>Nama:</label>
                <input
                    type="text"
                    value={name}
                    onChange={handleNameChange}
                />
            </div>
            <div className="form-group">
                <label>Umur:</label>
                <input
                    type="number"
                    value={age}
                    onChange={handleAgeChange}
                />
            </div>
            <div className="form-group checkbox-group">
                <label>
                    <input
                        type="checkbox"
                        checked={isDarkMode}
                        onChange={toggleDarkMode}
                    />
                    Dark Mode
                </label>
            </div>
            
            <p className="storage-status">
                Hello, **{name}** ({age} tahun). Dark Mode: **{isDarkMode ? 'ON' : 'OFF'}**
            </p>
            <p>Coba refresh browser untuk melihat data tersimpan.</p>
        </div>
    );
}

export default LocalStorageDemo;