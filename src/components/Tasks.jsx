import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Tooltip from './utils/Tooltip';
import Loader from './utils/Loader';

const HARD_CODED_URL = "https://todo-list-service-oh3x.onrender.com";

const Tasks = () => {
  const authState = useSelector((state) => state.authReducer); // Get token from Redux store
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const config = {
          url: `${HARD_CODED_URL}/api/tasks/`,
          method: 'get',
          headers: { Authorization: authState.token }, // Add token to headers
        };
        const response = await axios(config);
        setTasks(response.data.tasks); // Assuming the response contains a `tasks` array
      } catch (error) {
        console.error('Error fetching tasks:', error);
      } finally {
        setLoading(false);
      }
    };

    if (authState.isLoggedIn) {
      fetchTasks();
    }
  }, [authState.isLoggedIn, authState.token]);

  const handleDelete = async (taskId) => {
    try {
      const config = {
        url: `${HARD_CODED_URL}/api/tasks/${taskId}`,
        method: 'delete',
        headers: { Authorization: authState.token }, // Add token to headers
      };
      await axios(config);
      setTasks(tasks.filter((task) => task._id !== taskId)); // Update state after deletion
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  return (
    <div className="my-2 mx-auto max-w-[700px] py-4">
      {tasks.length !== 0 && (
        <h2 className="my-2 ml-2 md:ml-0 text-xl">Your tasks ({tasks.length})</h2>
      )}
      {loading ? (
        <Loader />
      ) : (
        <div>
          {tasks.length === 0 ? (
            <div className="w-[600px] h-[300px] flex items-center justify-center gap-4">
              <span>No tasks found</span>
              <Link
                to="/tasks/add"
                className="bg-blue-500 text-white hover:bg-blue-600 font-medium rounded-md px-4 py-2"
              >
                + Add new task
              </Link>
            </div>
          ) : (
            tasks.map((task, index) => (
              <div
                key={task._id}
                className="bg-white my-4 p-4 text-gray-600 rounded-md shadow-md"
              >
                <div className="flex">
                  <span className="font-medium">Task #{index + 1}</span>

                  <Tooltip text={"Edit this task"} position={"top"}>
                    <Link
                      to={`/tasks/${task._id}`}
                      className="ml-auto mr-2 text-green-600 cursor-pointer"
                    >
                      <i className="fa-solid fa-pen"></i>
                    </Link>
                  </Tooltip>

                  <Tooltip text={"Delete this task"} position={"top"}>
                    <span
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDelete(task._id)}
                    >
                      <i className="fa-solid fa-trash"></i>
                    </span>
                  </Tooltip>
                </div>
                <div className="whitespace-pre">{task.description}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Tasks;