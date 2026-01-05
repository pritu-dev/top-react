import React from 'react';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from "react-router-dom";

function Images() { 
   return (
      <>
      <div className="container ">
         <div className="row">
            <h1>All chats </h1><br />
            <div className="col-6 mt-5">
               <Link to="/send"><Button variant="contained" endIcon={<SendIcon />}> Send </Button></Link> &nbsp;&nbsp;
               <Link to="/delete"><Button variant="outlined" startIcon={<DeleteIcon />}>Delete</Button></Link><br /><br />
               <Link to="/edit/:id"><Button variant="contained">Edit </Button></Link>&nbsp;&nbsp;
               <Link to="/show"><Button variant="contained">Show</Button></Link>
          </div>
      </div>
   </div>
</>
   );
}

export default Images;