import { useState, useEffect } from "react";
import React from "react";
import Data from "./data.jsx";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
        );
        if (!response.ok) {
          throw new Error("Check your internet connection or try again later.");
        }
        const data = await response.json();
        console.log(data);
        setUserData(data);
      } catch (err) {
        setError('Check Internet Connection');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <>
    {error  && (<Data title="Error" des={error} />)}
      {loading ? (
        <Data title="Loading..." des="Please wait while we load the data." />
      ) : (

        userData.map((post) => (
          <Data key={post.id} title={post.title} des={post.body} />
        ))
      )}
    </>
  );
}

export default App;
