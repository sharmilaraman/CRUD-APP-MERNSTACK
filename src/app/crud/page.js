"use client";
import React, { useEffect, useState } from "react";
import { Trash2, Pencil, Save, XCircle } from "lucide-react";
import toast from "react-hot-toast";

import axios from "axios";
export default function Crud() {
  const [text, setText] = useState("");
  const [quotes, setQuotes] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  //Fetch quotes from the server
  const getQuotes = async () => {
    const response = await axios.get("http://localhost:4000/api/quotes");
    setQuotes(response.data);
    console.log(response.data);
  };
  //use useEffect to call the getQuotes function
  useEffect(() => {
    getQuotes();
  }, []);

  //Function to add a new quote
  const handleAdd = async () => {
    if (!text.trim()) {
      toast.error("Please fill a quote");
    } else {
      await axios.post("http://localhost:4000/api/quotes", { quote: text });
      toast.success("Quote added successfully");
      setText("");
      getQuotes();
    }
  };

  //Funciton to update a quote
  const startEdit = async (id,text) => {
    setEditingId(id);
    setEditingText(text);
  };

  //Function to delete a quote
  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this quote?")) {
      await axios.delete(`http://localhost:4000/api/quotes/${id}`)
      toast.success("Quote deleted successfully");
      getQuotes();
     
    };
  }
  //Function to cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setEditingText("");
  };
  //Function to save the updated quote
  const handleUpdate = async () => { 
    if(!editingText.trim()){
      toast.error("Please fill a quote to edit");
      
    }
    else {
      await axios.put(`http://localhost:4000/api/quotes/${editingId}`, { quote: editingText });
      setEditingId(null);
      setEditingText("");
      toast.success("Quote updated successfully");
      getQuotes();
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 py-12  px-4 md:px-10">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[#6F36E8]">
        📝 My Quotes APP
      </h1>

      {/* Create a form */}
      <div className="max-w-xl mx-auto mb-10 flex gap-3">
        <input
          onChange={(e) => setText(e.target.value)} value={text}
          className="w-full px-4 py-2 h-[40px] rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#6F36E8] focus:border-transparent"
          type="text"
          placeholder="Type your quote..."
        />
        <button
          onClick={handleAdd}
          className="bg-[#6F36E8] h-[40px] text-white px-5 py-2 rounded-lg hover:bg-[#5c2ec4] transition duration-200 shadow-sm"
        >
          Add
        </button>
      </div>

      {/* Quotes List */}
      <div className="max-w-xl mx-auto space-y-4">
        {quotes.map((q) => (
          <div
            className="bg-white p-4 rounded-lg shadow-md flex flex-col"
            key={q._id}
          >
            {editingId === q._id ? (
              <>
                <div className=" w-full flex flex-col md:flex-row gap-2">
                  <input type="text" value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="w-full border rounded-md px-3 py-2 border-[#6F36E8]" />
                  
                  <div className="flex gap-2 ">
                    <button className="text-white px-3 py-2 rounded-md bg-green-500 flex items-center gap-1" onClick={handleUpdate}><Save size={16}/>Save</button>
                    <button className="text-white px-3 py-2 rounded-md bg-gray-500 flex items-center gap-1" onClick={handleCancel}><XCircle size={16} />Cancel</button>
                  </div>
                </div>
            </>
            ):(
             <div className="flex justify-between items-center w-full">
              <p className="text-black">{q.quote}</p>
              <div className="flex gap-4">
                <button
                  className="text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                  onClick={()=>startEdit(q._id,q.quote)}
                >
                  <Pencil size={16} />
                  Edit
                </button>
                <button
                  className="text-red-600 hover:text-red-800 flex items-center gap-1 cursor-pointer"
                  onClick={() => handleDelete(q._id)}
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            </div>
            )
          }
          </div>
        ))}
      </div>
    </div>
  );
}
