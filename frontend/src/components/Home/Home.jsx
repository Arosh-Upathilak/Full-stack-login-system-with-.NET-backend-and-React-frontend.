import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AppContext } from '../../context/AppContext';

function Home() {
  const [userInfo, setUserInfo] = useState(null);
  const { url } = useContext(AppContext);

  useEffect(() => {  
    const fetchData = async () => {
      const user = localStorage.getItem('user');
      try {
        const response = await axios.get(`${url}/home/${user}`, { withCredentials: true });
        setUserInfo(response.userInfo);
        console.log(response.userInfo);
      }catch (error) {
        console.error('Error fetching user info:', error); 
      }
    }
  }, [])


  return (
    <div className='flex justify-center items-center flex-col border min-h-screen p-4 '>
      <h1 className='text-xl'>Welcome to the Home Page</h1>
      {userInfo ? (
        <div>
          <h2>User Information:</h2>
          <table className='border p-4'>
            <tbody>
              <tr>
                <th>Username:</th>
                <th>Email:</th>
                <th>Role:</th>
                <th>Created Date:</th>
              </tr>
              <tr>
                <td>{userInfo.UserName}</td>
                <td>{userInfo.Email}</td>
                <td>{userInfo.IsAdmin}</td>
                <td>{userInfo.CreatedDate? userInfo.CreatedDate.split(":")[0]:""}</td>
              </tr>
            </tbody>
          </table>
        </div>
      ) : (
        <p className='text-red-600'>Loading user information...</p>
      )}
    </div>
  )
}

export default Home
