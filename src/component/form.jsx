import React, { useState, Effect, useEffect } from "react";
import "./form.css"

const Form = () => {


        const [title, setTitle] = useState('');
        const [description, setDescription] = useState('');
        const [is_completed, setIn_Compleled] = useState('');
        const [data, setData] = useState('');
        const [id, setId] = useState('');

        async function submitData(body){
                const resp = await fetch("http://127.0.0.1:8000/task/create",
                        {
                                'method': 'POST',
                                'headers' : {
                                        'Content-Type': 'application/json'
                                },
                                'body': JSON.stringify(body)
                        });

                        if(resp.status == 200){
                                const res = await fetch("http://127.0.0.1:8000/task/all_task");
                                
                                const data = await res.json();
                                setData(data.data)       
                        }

                        const result = await resp.json();
        }
        
        const handleForm = (e) => {
                e.preventDefault();
                if(title && description){
                        const body = {
                                title, description, is_completed
                        };
                        submitData(body)
                }
        }

        return (<div className="main_form">
        <form onSubmit={handleForm}>

                <label>Title</label><input type="text" value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
                <br />

                <label>Description</label><textarea value={description} rows='10' cols='40' placeholder="Description" onChange={(e) => setDescription(e.target.value)}></textarea>
                <br />
                <label>Is_Completed</label>
                <input type="radio" name='is_completed' id="true" value={true} onChange={(e) => setIn_Compleled(e.target.value)} /><label htmlFor="true" >True</label>
                <input type="radio" name='is_completed' id='false' value={false} onChange={(e) => setIn_Compleled(e.target.value)} /><label htmlFor="false">False</label>
                <br></br>
                <br></br>
                <button>Submit</button>

        </form>
        <br></br>
        <br />
        <hr />
        { data && 
        <table border={'1px solid black'}>
                <thead>
                        <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Description</th>
                                <th>Is_Completed</th>
                                <th>Editable</th>
                        </tr>

                </thead>
                <tbody>
                        {
                                data.map( (ele) => {
                                        return(
                                                <tr>
                                                        <td>{ele?.id}</td>
                                                        <td>{ele?.title}</td>
                                                        <td>{ele?.description}</td>
                                                        <td>{JSON.stringify(ele?.is_completed)}</td>
                                                        <td onClick={() =>setId(ele?.id)}>Update</td>
                                                </tr>
                                        )
                                }) 
                        }
                </tbody>
        </table>
        }
        
        </div>)
}
export default Form;