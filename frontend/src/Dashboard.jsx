import React from 'react';
import Button from '@mui/material/Button';

function Dashboard() {
    return (  
        <>
          <div>
             <Button variant="text">Text</Button>
             <Button variant="contained">Contained</Button>
             <Button variant="outlined">Outlined</Button>
             <Button variant="contained">Send Message</Button>
          </div>
        </>
    );
}

export default Dashboard;