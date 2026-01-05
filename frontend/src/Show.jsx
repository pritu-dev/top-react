import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import "./show.css";
import { useState } from 'react';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

function Show() {
    const [formData, setFormData] = useState([]);

useEffect(() => {
  async function fetchData() {
    const response = await axios.get("http://localhost:8080/api/chats");
    console.log(response);
    setFormData(response.data.data);
  }
  fetchData();
}, []);

return (
    <div className='show'>
      <h2>All Chats</h2>

      {formData.map(chat => (
        <div key={chat._id} className='show'>

          <p>id: {chat._id}</p>
          <p><b>From:</b> {chat.from}</p>
          <p><b>To:</b> {chat.to}</p>
          <p className='msg'><b>Message:</b> {chat.message}</p>
          <p><b>Created:</b> {new Date(chat.created_At).toLocaleString()}</p>
          <Link to={`/edit/${chat._id}`} state={{ chat }}>
            <button>Edit</button>
          </Link>

         
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Show;