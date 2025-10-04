import { CardContent } from "@mui/material"
import { Typography } from "antd"
import { useEffect ,useState} from "react"
import { Space, Table, Tag,Button  } from 'antd';
import { useNavigate } from "react-router-dom";
const { Column } = Table;
export default function TaskList() {
const [tasks,setTask] = useState([])
 const navigate = useNavigate()
  const loadTask =  async () =>{
    const response = await fetch('http://localhost:4000/tasks')
     const data = await response.json()
     setTask(data)
  }

  const handleDelete = async (id) => {
    await fetch('http://localhost:4000/tasks/${id}',{
      method: "DELETE",
      

    })
    
    setTask(tasks.filter(task => task.id !== id ));
  }
 
useEffect(() =>{
    loadTask()
  },[])

  return (
    <>
      <h1>Lista de Tareas</h1>
      <Table dataSource={tasks}>
        <Column title="Título" dataIndex="title" key="title" />
        <Column title="Descripción" dataIndex="descripcion" key="descripcion" />
        <Column
          title="Acción"
            key="action"
          render={(_, record) => (
            <Space size="middle">
             <Button type="primary" htmlType="submit"  onClick={() => navigate(`/task/${record.id}/edit`)}  >
        editar
      </Button>
                 <Button type="primary" htmlType="submit"  onClick={() =>handleDelete(record.id)}  >
        eliminar
      </Button>
            </Space>
          )}
        />
      </Table>
    </>
  );
}