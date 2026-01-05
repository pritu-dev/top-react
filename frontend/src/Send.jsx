import React, { useState } from 'react';
import { Link ,useNavigate} from "react-router-dom";
// import { v4 as uuidv4 } from 'uuid';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import "./sendform.css";
import axios from "axios";

function Send() {
let navigate = useNavigate();
const [formData, setFormData]  = useState({
   from : "",
   to : "",
   message : "",
   created_At : ""
});

let handleInputChange = (event) => {
  console.log(formData);
  setFormData((prev) => {
    return {...prev, [event.target.name]: event.target.value};
  })
}

let handleOnSubmit = async (event) => {
  event.preventDefault();

  try {
    const res = await axios.post("http://localhost:8080/api/chat", formData);
    console.log("Success:", res.data);
    navigate("/show");
  } 
  catch (err) {
    const errorMsg = err.response.data;
    console.log(errorMsg);   
  }
};

    return ( 
        <>
          <div className='form'>
             <form onSubmit={handleOnSubmit}>

              <label htmlFor="from">From  : </label>
              <input type="text" 
              onChange={ () => handleInputChange(event)} 
              name="from" 
              id="from"
              value={formData.from}
              /> 
              <br /> <br />

              <label htmlFor="to">To : </label>
              <input type="text" 
              onChange={ () => handleInputChange(event)}
              value={formData.to}
              name="to" id="to"/>
              <br /> <br />

              <label htmlFor="message">Message : </label>
              <input type="text" 
              onChange={ () => handleInputChange(event)}
              value={formData.message}
              name="message" id="message"/><br /> <br />

              <label htmlFor="created">Created At</label>
              <input type="text" name="created_At" 
              onChange={ () => handleInputChange(event)}
              value={formData.created_At}
              id="created"/><br /> <br />

            <Button type="submit" variant="contained" endIcon={<SendIcon />}> Send </Button> &nbsp;&nbsp;

             </form>
          </div>
        </>
     );
}

export default Send;