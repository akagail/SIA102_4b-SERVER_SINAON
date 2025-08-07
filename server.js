const express = require(`express`);
const app = express();
const PORT = 3000;

app.get(`/`, (req, res) => {
    res.send(`
        <!DOCTYPE HTML>
        <html>
        <head>
            <title>SINAON Server</title>
        </head>
        <body style="
        background-color: #F5F5F5;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        ">
            <div style="
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 220px;
                width: 700px;
                font-family: Segoe UI Light, sans-serif;
                letter-spacing: 0.5px;
                background-color: #FFFFFF;
                border-radius: 10px;
                box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);"> 
                <h1 style="font-weight: 600;">Server under Maintenance</h1>
                <p style="letter-spacing: 0.5px;">
                We are currently performing scheduled maintenance. Please check later.
                </p>
                <p style="letter-spacing: 0.5px;">
                Thank you for your patience!
                </p>
            </div>
        </body>
        </html>
        
        
        `);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});