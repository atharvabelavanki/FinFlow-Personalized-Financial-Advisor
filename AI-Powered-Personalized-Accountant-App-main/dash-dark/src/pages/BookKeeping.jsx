import React from 'react';

const BookKeeping = () => {
    return (
        <div className={'!p-[24px]'}>
            <div style={{ width: "100%", height: "100vh", border: "none" }}>
                <iframe
                    allow="microphone;"
                    src="http://localhost:5176/"
                    width="100%"
                    height="100%"
                    style={{ border: "none" }}
                />
            </div>
        </div>
    );
};

export default BookKeeping;

