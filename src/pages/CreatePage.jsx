
import { ArrowLeftIcon } from 'lucide-react';
import React from 'react'
import { useState } from 'react'
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router';
import api from '../lib/axios';

const CreatePage = () => {
    const[title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async(e) =>{
        e.preventDefault();
       
        if(!title.trim() || !content.trim()){
            toast.error("All fields are required");
            return;
        }
        setLoading(true)
        try {
            await api.post("/notes",{title,content})
            toast.success("Note created successfully")
            navigate("/");
        } catch (error) {
            console.log("Error creating Note", error)
            if(error.response.status === 429){
                toast.error("you are creating note too fast",{duration:4000, icon:"💀"})
            }
            else{
                toast.error("Failed creating note")
            }
        }finally{
            setLoading(false);
        }

    }
  return (
  <div className="min-h-screen w-full py-10 px-4">
      <div className="max-w-2xl mx-auto">
        
        {/* Back button - Styled with emerald hover */}
        <Link 
          to="/" 
          className="group flex items-center gap-2 text-gray-400 hover:text-[#00FF9D] transition-colors mb-8 w-fit"
        >
          <ArrowLeftIcon className="size-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Notes</span>
        </Link>

        {/* Form Card - Matching the NoteCard style */}
        <div className="bg-[#161616] border-t-2 border-[#00FF9D]/50 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-8 tracking-tight">
              Create New Note
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Title Input */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 ml-1">Title</label>
                <input
                  type="text"
                  placeholder="What's on your mind?"
                  className="w-full bg-[#1e1e1e] border border-white/5 focus:border-[#00FF9D]/50 text-white rounded-xl px-4 py-3 outline-none transition-all placeholder:text-gray-600"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Content Textarea */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-400 ml-1">Content</label>
                <textarea
                  placeholder="Start typing..."
                  className="w-full bg-[#1e1e1e] border border-white/5 focus:border-[#00FF9D]/50 text-white rounded-xl px-4 py-3 outline-none transition-all placeholder:text-gray-600 min-h-200px resize-none"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>

              {/* Submit Button - High Contrast Emerald */}
              <div className="card-actions justify-center">
                <button type='submit' className='btn btn-primary' disabled={loading}>
                    {loading?"Creating...":"Create Note"}
                </button>
                
              </div> 

            </form>
          </div>
        </div>
      </div>
    </div>

  )
}

export default CreatePage
