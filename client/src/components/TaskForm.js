import React from 'react';
import { Col, Descriptions, Row } from 'antd';
import { Flex, Input,Button } from 'antd';
import {  } from '@mui/material';
import { useState, useEffect} from 'react';
import { useNavigate,useParams } from 'react-router-dom';

const { TextArea } = Input;
const onChange = e => {
  console.log('Change:', e.target.value);
};



export default function TaskForm() {

const [task,setTask] = useState({
  title: "",
  description: "",
})
const[editing,setEditing] =useState(false);
const[loading, setloading] = useState(false);

const navigate = useNavigate()
const params = useParams()

  const handleSumbit = async (e)=>{
    e.preventDefault();
    setloading(true);

    if (editing ){
      await fetch (`http://localhost:4000/tasks/${params.id}`,{
        method: "PUT",
        body: JSON.stringify(task),
        headers:{
          "Content-Type": "application/json"
        },
      });
      
    }else{
      const res = await fetch('http://localhost:4000/tasks',{
        method: "POST",
        body: JSON.stringify(task),
        headers:{
          "Content-Type": "application/json"
        },
        
    });
     
    }


    
     
    setloading(false);
     navigate('/')
  };
  
  const handlechange = (e) => 
    setTask({...task,[e.target.name]: e.target.value});

  const loadTask = async (id) => {
    const res =  await fetch(`http://localhost:4000/tasks/${id}`)
    const data = await res.json()
  setTask({title: data.title, description: data.descripcion});
  setEditing(true)
  }

  useEffect(()=>{
   if (params.id){
   loadTask(params.id)
   }
  },[params.id])
  return (
  <Row>
    <Col span={18} push={6}>
      createTask
    </Col>
      <Col span={18} push={6}>
      <form onSubmit={handleSumbit}>
        <Flex vertical gap={32} >
    <Input showCount maxLength={20} onChange={handlechange} name="title" value ={task.title} />
    
    <TextArea
      showCount
      maxLength={100}
      onChange={handlechange}
      value ={task.description}
      placeholder="disable resize"
      name="description"
      
      style={{ height: 120, resize: 'none' }}
      
    />
  </Flex>

     <Button type="primary" htmlType="submit" >
        Submit
      </Button>
      </form>
    </Col>
  </Row>
  )
}
