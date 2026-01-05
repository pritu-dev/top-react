// import { useLocation, useNavigate } from "react-router-dom";
// import { useState, useEffect } from "react";
// import axios from "axios";
// import { v4 as uuidv4 } from 'uuid';

// function Edit() {
//     const location = useLocation();
//     const navigate = useNavigate();

//     const chat = location.state?.chat;

//   const [formData, setFormData] = useState({
//     from: "",
//     to: "",
//     message: "",
//     created_At: ""
//   });

//     // On mount, populate with existing data
//   useEffect(() => {
//     if (chat) {
//       setFormData({
//         from: chat.from,
//         to: chat.to,
//         message: chat.message,
//         created_At: chat.created_At
//       });
//     }
//   }, [chat]);

//     let handleInputChange = (event) => {
//     setFormData((prev) => {
//     return {...prev, [event.target.name]: event.target.value};
//   })
// };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`http://localhost:8080/api/chats/${id}`);
//       // Remove deleted chat from state
//       setFormData(prev => prev.filter(chat => chat._id !== id));
// s
//     } catch (err) {
//       alert(err.response?.data?.message || "Error deleting chat");
//     }
//   };

// const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       let data = await axios.put(`http://localhost:8080/api/chats/${chat._id}`, formData);
//       console.log(data);
//       navigate("/show"); // go back to chat list
//     } catch (err) {
//       alert(err.response?.data?.message || "Error updating chat");
//     }
//   };
//     return ( 
//         <>
//          <div>
//             <h1>Edit Chat </h1>
//             <form onSubmit={handleSubmit}>
//               <h2>{formData._id}</h2>
//                  <label htmlFor="from">From  : </label>
//                  <input type="text" 
//                  onChange={ () => handleInputChange(event)} 
//                  name="from" 
//                  id="from"
//                  value={formData.from}
//               /> 
            
//               <label htmlFor="to">To : </label>
//               <input type="text" 
//               onChange={ () => handleInputChange(event)}
//               value={formData.to}
//               name="to" id="to"/>
//               <br /> <br />
              
              
//               <label htmlFor="message">Message : </label>
//               <input type="text" 
//               onChange={ () => handleInputChange(event)}
//               value={formData.message}
//               name="message" id="message"/><br /> <br />
              
//               <label htmlFor="created">Created At</label>
//               <input type="text" name="created_At" 
//               onChange={ () => handleInputChange(event)}
//               value={formData.created_At}
//               id="created"/><br /> <br />

//               <button>Submit</button>
//               <button onClick={() => handleDelete(chat._id)}>Delete</button>
//             </form>
//          </div>
//         </>
//      );
// }

// export default Edit;

import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function Edit() {
  const location = useLocation();
  const navigate = useNavigate();

  // Chat data passed from Show page
  const chat = location.state?.chat;

  const [formData, setFormData] = useState({
    from: "",
    to: "",
    message: "",
    created_At: ""
  });

  useEffect(() => {
    if (!chat) {
      navigate("/show");
      return;
    }

    setFormData({
      from: chat.from,
      to: chat.to,
      message: chat.message,
      created_At: chat.created_At
    });
  }, [chat, navigate]);
  

  // Handle input change
  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  // Update chat
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:8080/api/chats/${chat._id}`,
        formData
      );
      navigate("/show");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating chat");
    }
  };

  // Delete chat
  const handleDelete = async () => {
    // if (!window.confirm("Are you sure you want to delete this chat?")) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/chat/${chat._id}`
      );
      navigate("/show");
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting chat");
    }
  };

  return (
    <div>
      <h1>Edit Chat</h1>

      <form onSubmit={handleSubmit}>
        <label>From:</label>
        <input
          type="text"
          name="from"
          value={formData.from}
          onChange={handleInputChange}
        />
        <br /><br />

        <label>To:</label>
        <input
          type="text"
          name="to"
          value={formData.to}
          onChange={handleInputChange}
        />
        <br /><br />

        <label>Message:</label>
        <input
          type="text"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
        />
        <br /><br />

        <label>Created At:</label>
        <input
          type="text"
          name="created_At"
          value={formData.created_At}
          onChange={handleInputChange}
        />
        <br /><br />

        <button type="submit">Update</button>
        &nbsp;&nbsp;
        <button type="button" onClick={handleDelete}>
          Delete
        </button>
      </form>
    </div>
  );
}

export default Edit;
