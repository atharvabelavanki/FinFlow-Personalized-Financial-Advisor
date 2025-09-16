import React from 'react';

const SavrAI = () => {
    return (
        <div>
            <div style={{ width: "100%", height: "100vh", border: "none" }}>
                <iframe
                    allow="microphone;"
                    src="http://localhost:8503/"
                    width="100%"
                    height="100%"
                    style={{ border: "none" }}
                />
            </div>
        </div>
    );
};

export default SavrAI;
